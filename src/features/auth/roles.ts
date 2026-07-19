export type Role = 'admin' | 'producer'

export interface Identity {
  role: Role
  producer: string | null
}

/**
 * En producción el rol debería resolverse desde claims o grupos de Azure AD B2B.
 * Mientras no existan esos claims, se resuelve con una lista local de correos
 * administrativos y un mapeo de dominios/correos a productoras.
 */
const ENV_ADMIN_EMAILS = (process.env.NEXT_PUBLIC_ADMIN_EMAILS ?? '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean)

export const ADMIN_EMAILS = ['admin@westpanoramix.com', ...ENV_ADMIN_EMAILS]

/**
 * Productora asignada a cualquier cuenta no administrativa que no calce con un
 * correo/dominio conocido. Configurable por entorno para demos con cuentas reales.
 */
const DEFAULT_PRODUCER = (process.env.NEXT_PUBLIC_DEFAULT_PRODUCER ?? '').trim() || null

const PRODUCER_BY_DOMAIN: Record<string, string> = {
  'gamboaproducciones.com': 'Gamboa Producciones',
  'andeslive.com': 'Andes Live',
  'novastage.com': 'Nova Stage',
  'pacificoeventos.com': 'Pacífico Eventos',
  'westpanoramix.com': 'West Panoramix',
}

const PRODUCER_BY_EMAIL: Record<string, string> = {
  'gamboa@westpanoramix.com': 'Gamboa Producciones',
  'andes@westpanoramix.com': 'Andes Live',
  'nova@westpanoramix.com': 'Nova Stage',
  'pacifico@westpanoramix.com': 'Pacífico Eventos',
}

export function resolveIdentity(email: string | undefined | null): Identity {
  const normalized = (email ?? '').trim().toLowerCase()

  if (normalized && ADMIN_EMAILS.includes(normalized)) {
    return { role: 'admin', producer: null }
  }

  if (normalized && PRODUCER_BY_EMAIL[normalized]) {
    return { role: 'producer', producer: PRODUCER_BY_EMAIL[normalized] }
  }

  const domain = normalized.split('@')[1]
  if (domain && PRODUCER_BY_DOMAIN[domain]) {
    return { role: 'producer', producer: PRODUCER_BY_DOMAIN[domain] }
  }

  return { role: 'producer', producer: DEFAULT_PRODUCER }
}
