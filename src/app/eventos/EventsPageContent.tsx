'use client'

import { useTranslation } from 'react-i18next'

type EventsPageContentProps = {
  total: number
}

export default function EventsPageContent({ total }: EventsPageContentProps) {
  const { t } = useTranslation()

  return (
    <header className="page-header page-header--split">
      <div>
        <span className="eyebrow">{t('events.subtitle')}</span>
        <h1>{t('events.title')}</h1>
      </div>
      <p className="page-meta">{total}</p>
    </header>
  )
}
