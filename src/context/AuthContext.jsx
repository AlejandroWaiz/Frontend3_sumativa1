import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { loginLocalRequest } from '../services/authLocal.js'
import { auth, googleProvider } from '../services/firebase.js'

const AuthContext = createContext(null)

const SESSION_KEY = 'globalEvents.session'
const ALLOWED_DOMAINS = ['duocuc.cl', 'globalevents.cl', 'gmail.com']

function isAllowedEmail(email = '') {
  const domain = email.split('@').pop()?.toLowerCase()
  return ALLOWED_DOMAINS.includes(domain)
}

function readStoredSession() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY))
  } catch {
    sessionStorage.removeItem(SESSION_KEY)
    return null
  }
}

function storeSession(session) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

function clearStoredSession() {
  sessionStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(SESSION_KEY)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredSession()?.user || null)
  const [authType, setAuthType] = useState(() => user?.authProvider || null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      const currentSession = readStoredSession()

      if (firebaseUser && currentSession?.user?.authProvider === 'cloud') {
        setUser(currentSession.user)
        setAuthType('cloud')
      }

      setLoading(false)
    })

    return unsubscribe
  }, [])

  const loginLocal = useCallback(async (credentials) => {
    const session = await loginLocalRequest(credentials)

    setUser(session)
    setAuthType('local')
    storeSession({ user: session })
    navigate('/bienvenida')
  }, [navigate])

  const loginGoogle = useCallback(async () => {
    const result = await signInWithPopup(auth, googleProvider)
    const firebaseUser = result.user
    const email = firebaseUser.email || ''

    if (!isAllowedEmail(email)) {
      await firebaseSignOut(auth)
      clearStoredSession()
      setUser(null)
      setAuthType(null)
      navigate('/')
      throw new Error('Esta cuenta no pertenece a un dominio autorizado.')
    }

    const cloudSession = {
      id: firebaseUser.uid,
      nombre: firebaseUser.displayName || email,
      email,
      authProvider: 'cloud',
    }

    setUser(cloudSession)
    setAuthType('cloud')
    storeSession({ user: cloudSession })
    navigate('/bienvenida')
  }, [navigate])

  const logout = useCallback(async () => {
    if (auth.currentUser) {
      await firebaseSignOut(auth)
    }

    clearStoredSession()
    setUser(null)
    setAuthType(null)
    navigate('/')
  }, [navigate])

  const value = useMemo(
    () => ({
      user,
      authType,
      isAuthenticated: Boolean(user),
      loading,
      loginLocal,
      loginGoogle,
      logout,
    }),
    [authType, loading, loginGoogle, loginLocal, logout, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }

  return context
}
