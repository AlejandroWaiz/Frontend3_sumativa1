'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import ProtectedRoute from '@/features/auth/ProtectedRoute'
import { useAuth } from '@/features/auth/AuthContext'
import { countByStatus } from '@/lib/formatters'
import type { Event } from '@/types/event'

type DashboardContentProps = {
  initialEvents: Event[]
}

function DashboardView({ initialEvents }: DashboardContentProps) {
  const { t } = useTranslation()
  const { user, role, producer } = useAuth()

  const events = useMemo(() => {
    if (role === 'admin') {
      return initialEvents
    }
    return initialEvents.filter((event) => event.producer === producer)
  }, [initialEvents, role, producer])

  const metrics = [
    { key: 'total', label: t('home.metrics.total'), value: events.length },
    {
      key: 'pending',
      label: t('status.pending'),
      value: countByStatus(events, 'pending'),
    },
    {
      key: 'started',
      label: t('status.started'),
      value: countByStatus(events, 'started'),
    },
    {
      key: 'finished',
      label: t('status.finished'),
      value: countByStatus(events, 'finished'),
    },
  ]

  return (
    <section className="dashboard-page">
      <header className="page-header">
        <span className="eyebrow">
          {t('dashboard.greeting', { name: user?.name ?? '' })}
        </span>
        <h1>{t('dashboard.title')}</h1>
        <p>
          {role === 'admin'
            ? t('dashboard.subtitleAdmin')
            : t('dashboard.subtitleProducer', { producer: producer ?? '' })}
        </p>
      </header>

      <section className="summary-grid" aria-label={t('dashboard.metricsAria')}>
        {metrics.map((metric) => (
          <article key={metric.key} className="summary-card">
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </section>

      <div className="home-actions">
        <Link href="/eventos" className="button button--primary">
          {t('dashboard.goEvents')}
        </Link>
        {role === 'admin' && (
          <Link href="/eventos/nuevo" className="button button--ghost">
            {t('home.createEvent')}
          </Link>
        )}
        <Link href="/productora" className="button button--ghost">
          {t('nav.producer')}
        </Link>
      </div>
    </section>
  )
}

export default function DashboardContent({ initialEvents }: DashboardContentProps) {
  return (
    <ProtectedRoute>
      <DashboardView initialEvents={initialEvents} />
    </ProtectedRoute>
  )
}
