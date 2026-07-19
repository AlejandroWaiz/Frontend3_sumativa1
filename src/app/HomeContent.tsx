'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/features/auth/AuthContext'

export default function HomeContent() {
  const { t } = useTranslation()
  const router = useRouter()
  const { ready, isAuthenticated } = useAuth()

  useEffect(() => {
    if (ready && isAuthenticated) {
      router.replace('/dashboard')
    }
  }, [ready, isAuthenticated, router])

  return (
    <section className="landing">
      <div className="landing__content">
        <span className="eyebrow">{t('brand')}</span>
        <h1>{t('home.title')}</h1>
        <p>{t('home.subtitle')}</p>

        <div className="home-actions">
          <Link href="/login" className="button button--primary">
            {t('auth.enter')}
          </Link>
        </div>
      </div>
    </section>
  )
}
