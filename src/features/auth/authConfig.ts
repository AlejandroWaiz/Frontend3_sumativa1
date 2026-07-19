import type { Configuration, RedirectRequest } from '@azure/msal-browser'

const clientId = process.env.NEXT_PUBLIC_AZURE_CLIENT_ID ?? ''
const tenantId = process.env.NEXT_PUBLIC_AZURE_TENANT_ID ?? ''
const redirectUri =
  process.env.NEXT_PUBLIC_AZURE_REDIRECT_URI ??
  (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')
const authority =
  process.env.NEXT_PUBLIC_AZURE_AUTHORITY ??
  (tenantId ? `https://login.microsoftonline.com/${tenantId}` : '')

/**
 * Azure sólo se considera configurado cuando existen las credenciales mínimas.
 * Si faltan, la app habilita el acceso de desarrollo sin tocar el flujo real.
 */
export const isAzureConfigured = Boolean(clientId && authority)

export const msalConfig: Configuration = {
  auth: {
    clientId,
    authority,
    redirectUri,
    postLogoutRedirectUri: redirectUri,
  },
  cache: {
    cacheLocation: 'localStorage',
  },
}

export const loginRequest: RedirectRequest = {
  scopes: ['openid', 'profile', 'email'],
}
