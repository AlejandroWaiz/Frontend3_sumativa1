import { LOCALE_BY_COUNTRY } from './countries'

export function formatDateTime(
  value: string,
  language: string,
  countryCode?: string,
): string {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  const locale =
    countryCode && LOCALE_BY_COUNTRY[countryCode]
      ? LOCALE_BY_COUNTRY[countryCode]
      : language === 'en'
        ? 'en-US'
        : 'es-CL'

  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

export function formatRegisteredAt(
  value: string,
  language: string,
  countryCode?: string,
): string {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  const locale =
    countryCode && LOCALE_BY_COUNTRY[countryCode]
      ? LOCALE_BY_COUNTRY[countryCode]
      : language === 'en'
        ? 'en-US'
        : 'es-CL'

  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: countryCode === 'US',
  }).format(date)
}

export function toDateTimeLocalValue(value: string): string {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  const offset = date.getTimezoneOffset()
  const local = new Date(date.getTime() - offset * 60_000)
  return local.toISOString().slice(0, 16)
}

export function filterEventsByProfile<T extends { producer: string }>(
  events: T[],
  profile: string,
): T[] {
  if (profile === 'admin') {
    return events
  }

  return events.filter((event) => event.producer === profile)
}

export function countByStatus<T extends { status: string }>(
  events: T[],
  status: string,
): number {
  return events.filter((event) => event.status === status).length
}
