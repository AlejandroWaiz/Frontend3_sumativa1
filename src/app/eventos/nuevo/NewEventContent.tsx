'use client'

import { useTranslation } from 'react-i18next'

export default function NewEventContent() {
  const { t } = useTranslation()

  return (
    <header className="page-header">
      <span className="eyebrow">{t('nav.create')}</span>
      <h1>{t('form.title')}</h1>
      <p>{t('form.subtitle')}</p>
    </header>
  )
}
