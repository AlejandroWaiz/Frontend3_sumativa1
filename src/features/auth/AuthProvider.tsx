'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  MsalProvider,
  useIsAuthenticated,
  useMsal,
} from '@azure/msal-react'
import {
  EventType,
  PublicClientApplication,
  type AuthenticationResult,
} from '@azure/msal-browser'
import { isAzureConfigured, loginRequest, msalConfig } from './authConfig'
import { AuthContext, type AuthContextValue, type AuthUser } from './AuthContext'
import { resolveIdentity } from './roles'

const DEV_SESSION_KEY = 'wp-dev-session'

function buildValue(user: AuthUser | null, usingAzure: boolean, actions: {
  loginWithMicrosoft: () => void
  loginAsDev: (email: string, name?: string) => void
  logout: () => void
}, ready: boolean): AuthContextValue {
  const identity = user ? resolveIdentity(user.email) : null

  return {
    ready,
    isAuthenticated: Boolean(user),
    user,
    role: identity?.role ?? null,
    producer: identity?.producer ?? null,
    usingAzure,
    ...actions,
  }
}

let msalInstance: PublicClientApplication | null = null

function getMsalInstance(): PublicClientApplication {
  if (!msalInstance) {
    msalInstance = new PublicClientApplication(msalConfig)
  }
  return msalInstance
}

function AzureAuthBridge({ children }: { children: React.ReactNode }) {
  const { instance, accounts, inProgress } = useMsal()
  const isAuthenticated = useIsAuthenticated()

  const account = accounts[0]

  const loginWithMicrosoft = useCallback(() => {
    void instance.loginRedirect(loginRequest)
  }, [instance])

  const logout = useCallback(() => {
    void instance.logoutRedirect()
  }, [instance])

  const loginAsDev = useCallback(() => {
    // No aplica cuando Azure está configurado.
  }, [])

  const ready = inProgress === 'none'

  const value = useMemo(() => {
    const user: AuthUser | null =
      isAuthenticated && account
        ? {
            name: account.name ?? account.username,
            email: (account.username ?? '').toLowerCase(),
          }
        : null

    return buildValue(
      user,
      true,
      { loginWithMicrosoft, loginAsDev, logout },
      ready,
    )
  }, [isAuthenticated, account, loginWithMicrosoft, loginAsDev, logout, ready])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

function DevAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(DEV_SESSION_KEY)
      if (stored) {
        setUser(JSON.parse(stored) as AuthUser)
      }
    } catch {
      // Ignorar sesión corrupta.
    }
    setReady(true)
  }, [])

  const loginAsDev = useCallback((email: string, name?: string) => {
    const nextUser: AuthUser = {
      email: email.toLowerCase(),
      name: name ?? email.split('@')[0],
    }
    window.localStorage.setItem(DEV_SESSION_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }, [])

  const logout = useCallback(() => {
    window.localStorage.removeItem(DEV_SESSION_KEY)
    setUser(null)
  }, [])

  const loginWithMicrosoft = useCallback(() => {
    // No hay credenciales Azure configuradas.
  }, [])

  const value = useMemo(
    () =>
      buildValue(
        user,
        false,
        { loginWithMicrosoft, loginAsDev, logout },
        ready,
      ),
    [user, loginWithMicrosoft, loginAsDev, logout, ready],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

function InsecureContextNotice() {
  return (
    <div className="auth-gate" role="alert">
      <h1>Contexto no seguro</h1>
      <p>
        Este navegador no expone la Web Crypto API, necesaria para el inicio de
        sesión con Microsoft. Abre la aplicación en{' '}
        <strong>http://localhost:3000</strong> (o mediante HTTPS), no por la IP
        de red ni por 127.0.0.1.
      </p>
    </div>
  )
}

function AzureAuthProvider({ children }: { children: React.ReactNode }) {
  // La instancia de MSAL sólo puede crearse en el navegador (requiere Web Crypto),
  // por eso se inicializa después del montaje y nunca durante el render en el servidor.
  const [instance, setInstance] = useState<PublicClientApplication | null>(null)
  const [cryptoUnavailable, setCryptoUnavailable] = useState(false)

  useEffect(() => {
    // La Web Crypto API sólo existe en contextos seguros (https o localhost).
    if (typeof window === 'undefined' || !window.crypto?.subtle) {
      setCryptoUnavailable(true)
      return
    }

    let active = true
    let msal: PublicClientApplication

    try {
      msal = getMsalInstance()
    } catch (error) {
      console.error('No se pudo inicializar MSAL:', error)
      setCryptoUnavailable(true)
      return
    }

    const callbackId = msal.addEventCallback((message) => {
      if (message.eventType === EventType.LOGIN_SUCCESS && message.payload) {
        const payload = message.payload as AuthenticationResult
        msal.setActiveAccount(payload.account)
      }
    })

    msal
      .initialize()
      .then(() => msal.handleRedirectPromise())
      .then((result) => {
        if (result?.account) {
          msal.setActiveAccount(result.account)
        } else if (!msal.getActiveAccount() && msal.getAllAccounts()[0]) {
          msal.setActiveAccount(msal.getAllAccounts()[0])
        }
      })
      .catch(() => {
        // Ignorar errores de redirección; la instancia queda disponible igualmente.
      })
      .finally(() => {
        if (active) {
          setInstance(msal)
        }
      })

    return () => {
      active = false
      if (callbackId) {
        msal.removeEventCallback(callbackId)
      }
    }
  }, [])

  if (cryptoUnavailable) {
    return <InsecureContextNotice />
  }

  if (!instance) {
    return null
  }

  return (
    <MsalProvider instance={instance}>
      <AzureAuthBridge>{children}</AzureAuthBridge>
    </MsalProvider>
  )
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  if (isAzureConfigured) {
    return <AzureAuthProvider>{children}</AzureAuthProvider>
  }

  return <DevAuthProvider>{children}</DevAuthProvider>
}
