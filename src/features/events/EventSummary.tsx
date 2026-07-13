'use client'

import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { countByStatus } from '@/lib/formatters'
import type { Event } from '@/types/event'

type EventSummaryProps = {
  events: Event[]
}

export default function EventSummary({ events }: EventSummaryProps) {
  const { t } = useTranslation()

  const metrics = useMemo(
    () => [
      { label: t('home.metrics.total'), value: events.length },
      {
        label: t('home.metrics.pending'),
        value: countByStatus(events, 'pending'),
      },
      {
        label: t('home.metrics.started'),
        value: countByStatus(events, 'started'),
      },
    ],
    [events, t],
  )

  return (
    <section className="summary-grid" aria-label="Event metrics">
      {metrics.map((metric) => (
        <article key={metric.label} className="summary-card">
          <span>{metric.label}</span>
          <strong>{metric.value}</strong>
        </article>
      ))}
    </section>
  )
}
