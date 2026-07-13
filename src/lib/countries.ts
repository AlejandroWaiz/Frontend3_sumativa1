export const PRODUCERS = [
  'Gamboa Producciones',
  'Andes Live',
  'Nova Stage',
  'Pacífico Eventos',
] as const

export const COUNTRIES = [
  { code: 'CL', labelKey: 'countries.chile' },
  { code: 'AR', labelKey: 'countries.argentina' },
  { code: 'MX', labelKey: 'countries.mexico' },
  { code: 'ES', labelKey: 'countries.spain' },
  { code: 'US', labelKey: 'countries.usa' },
] as const

export const CITIES_BY_COUNTRY: Record<string, string[]> = {
  CL: ['Santiago', 'Temuco', 'Valparaíso', 'Concepción'],
  AR: ['Buenos Aires', 'Córdoba', 'Mendoza'],
  MX: ['Ciudad de México', 'Guadalajara', 'Monterrey'],
  ES: ['Madrid', 'Barcelona', 'Valencia'],
  US: ['Miami', 'Nueva York', 'Los Ángeles'],
}

export const LOCALE_BY_COUNTRY: Record<string, string> = {
  CL: 'es-CL',
  AR: 'es-AR',
  MX: 'es-MX',
  ES: 'es-ES',
  US: 'en-US',
}

export const LANGUAGE_BY_COUNTRY: Record<string, 'es' | 'en'> = {
  CL: 'es',
  AR: 'es',
  MX: 'es',
  ES: 'es',
  US: 'en',
}

export const INITIAL_EVENT_ID = 1117
