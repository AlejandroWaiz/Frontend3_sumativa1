'use client'

import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { resources } from './resources'

const defaultLanguage =
  typeof navigator !== 'undefined' &&
  navigator.language.toLowerCase().startsWith('en')
    ? 'en'
    : 'es'

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: defaultLanguage,
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false,
    },
  })
}

export default i18n
