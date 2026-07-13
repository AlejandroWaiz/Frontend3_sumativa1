'use client'

import Link from 'next/link'
import { useTranslation } from 'react-i18next'

export default function HomeContent() {
  const { t } = useTranslation()

  return (
    <>
      <header className="page-header">
        <span className="eyebrow">{t('brand')}</span>
        <h1>{t('home.title')}</h1>
        <p>{t('home.subtitle')}</p>
      </header>

      <div className="home-actions">
        <Link href="/eventos" className="button button--primary">
          {t('home.viewEvents')}
        </Link>
        <Link href="/eventos/nuevo" className="button button--ghost">
          {t('home.createEvent')}
        </Link>
      </div>
    </>
  )
}
