'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useTranslation } from 'react-i18next'
import ProtectedRoute from '@/features/auth/ProtectedRoute'
import { useAuth } from '@/features/auth/AuthContext'
import { PRODUCERS } from '@/lib/countries'
import type { Event } from '@/types/event'

const ProducerEvents = dynamic(
  () => import('@/features/events/ProducerEvents'),
  {
    loading: () => (
      <div className="skeleton-grid">
        {Array.from({ length: 2 }).map((_, index) => (
          <article key={index} className="skeleton-card">
            <div className="skeleton-line skeleton-line--short" />
            <div className="skeleton-line" />
          </article>
        ))}
      </div>
    ),
  },
)

type ProducerPageClientProps = {
  initialEvents: Event[]
}

function ProducerView({ initialEvents }: ProducerPageClientProps) {
  const { t } = useTranslation()
  const { role, producer: ownProducer } = useAuth()
  const isAdmin = role === 'admin'
  const [producer, setProducer] = useState<string>(
    isAdmin ? PRODUCERS[0] : ownProducer ?? '',
  )

  useEffect(() => {
    if (!isAdmin && ownProducer) {
      setProducer(ownProducer)
    }
  }, [isAdmin, ownProducer])

  return (
    <section className="producer-page">
      <header className="page-header page-header--split">
        <div>
          <span className="eyebrow">{t('nav.producer')}</span>
          <h1>{producer || t('producerView.title')}</h1>
          <p>{t('producerView.subtitle')}</p>
        </div>

        {isAdmin && (
          <label className="event-filters">
            <span>{t('events.producer')}</span>
            <select
              value={producer}
              onChange={(event) => setProducer(event.target.value)}
            >
              {PRODUCERS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        )}
      </header>

      <ProducerEvents initialEvents={initialEvents} producer={producer} />
    </section>
  )
}

export default function ProducerPageClient({
  initialEvents,
}: ProducerPageClientProps) {
  return (
    <ProtectedRoute>
      <ProducerView initialEvents={initialEvents} />
    </ProtectedRoute>
  )
}
