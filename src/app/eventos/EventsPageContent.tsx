'use client'

import { useTranslation } from 'react-i18next'

export default function EventsPageContent() {
  const { t } = useTranslation()

  return (
    <header className="page-header page-header--split">
      <div>
        <span className="eyebrow">{t('events.subtitle')}</span>
        <h1>{t('events.title')}</h1>
      </div>
    </header>
  )
}
