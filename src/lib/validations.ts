import { CITIES_BY_COUNTRY } from './countries'
import type { EventFormValues } from '@/types/event'

const LATAM_COUNTRIES = ['CL', 'AR', 'MX', 'ES']
const DATETIME_LOCAL_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/

export type ValidationMessages = {
  required: string
  nameMin: string
  endAfterStart: string
  invalidDate: string
  invalidDateLatam: string
  invalidDateUs: string
  selectCountry: string
  selectCity: string
  selectStatus: string
  cityInvalidForCountry: string
}

export function parseDateTimeLocal(value: string): Date | null {
  if (!value || !DATETIME_LOCAL_PATTERN.test(value)) {
    return null
  }

  const [datePart, timePart] = value.split('T')
  const [year, month, day] = datePart.split('-').map(Number)
  const [hours, minutes] = timePart.split(':').map(Number)

  if (
    Number.isNaN(year) ||
    Number.isNaN(month) ||
    Number.isNaN(day) ||
    Number.isNaN(hours) ||
    Number.isNaN(minutes)
  ) {
    return null
  }

  const date = new Date(year, month - 1, day, hours, minutes)

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day ||
    date.getHours() !== hours ||
    date.getMinutes() !== minutes
  ) {
    return null
  }

  return date
}

function getCountryDateError(country: string, messages: ValidationMessages): string {
  if (country === 'US') {
    return messages.invalidDateUs
  }

  if (LATAM_COUNTRIES.includes(country)) {
    return messages.invalidDateLatam
  }

  return messages.invalidDate
}

function validateDateTimeForCountry(
  value: string,
  country: string,
  messages: ValidationMessages,
): string | true {
  const parsed = parseDateTimeLocal(value)

  if (!parsed) {
    return getCountryDateError(country, messages)
  }

  return true
}

function isEndAfterStart(startValue: string, endValue: string): boolean {
  const start = parseDateTimeLocal(startValue)
  const end = parseDateTimeLocal(endValue)

  if (!start || !end) {
    return true
  }

  return end.getTime() > start.getTime()
}

export function getValidationRules(messages: ValidationMessages) {
  return {
    name: {
      required: messages.required,
      minLength: { value: 3, message: messages.nameMin },
    },
    address: {
      required: messages.required,
    },
    country: {
      required: messages.selectCountry,
    },
    city: {
      required: messages.selectCity,
      validate: (value: string, formValues: EventFormValues) => {
        if (!value) {
          return messages.selectCity
        }

        const cities = CITIES_BY_COUNTRY[formValues.country] ?? []

        if (!cities.includes(value)) {
          return messages.cityInvalidForCountry
        }

        return true
      },
    },
    producer: {
      required: messages.required,
    },
    startDate: {
      required: messages.required,
      validate: (value: string, formValues: EventFormValues) => {
        if (!formValues.country) {
          return messages.selectCountry
        }

        const dateValidation = validateDateTimeForCountry(
          value,
          formValues.country,
          messages,
        )

        if (dateValidation !== true) {
          return dateValidation
        }

        if (
          formValues.endDate &&
          !isEndAfterStart(value, formValues.endDate)
        ) {
          return messages.endAfterStart
        }

        return true
      },
    },
    endDate: {
      required: messages.required,
      validate: (value: string, formValues: EventFormValues) => {
        if (!formValues.country) {
          return messages.selectCountry
        }

        const dateValidation = validateDateTimeForCountry(
          value,
          formValues.country,
          messages,
        )

        if (dateValidation !== true) {
          return dateValidation
        }

        if (
          formValues.startDate &&
          !isEndAfterStart(formValues.startDate, value)
        ) {
          return messages.endAfterStart
        }

        return true
      },
    },
    status: {
      required: messages.selectStatus,
    },
  }
}

export function getDateFormatHint(country: string, language: string): string {
  if (country === 'US') {
    return language.startsWith('en')
      ? 'Use the date picker (MM/DD/YYYY, AM/PM)'
      : 'Usa el selector de fecha (MM/DD/AAAA, AM/PM)'
  }

  if (LATAM_COUNTRIES.includes(country)) {
    return language.startsWith('en')
      ? 'Use the date picker (DD/MM/YYYY, 24h)'
      : 'Usa el selector de fecha (DD/MM/AAAA, 24h)'
  }

  return ''
}
