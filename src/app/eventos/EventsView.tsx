'use client'

import nextDynamic from 'next/dynamic'
import { Suspense } from 'react'
import EventsFeedbackLoader from './EventsFeedbackLoader'
import EventsPageContent from './EventsPageContent'
import type { Event } from '@/types/event'

const EventList = nextDynamic(() => import('@/features/events/EventList'), {
  loading: () => (
    <div className="skeleton-grid">
      {Array.from({ length: 3 }).map((_, index) => (
        <article key={index} className="skeleton-card">
          <div className="skeleton-line skeleton-line--short" />
          <div className="skeleton-line" />
          <div className="skeleton-line" />
        </article>
      ))}
    </div>
  ),
})

type EventsViewProps = {
  initialEvents: Event[]
}

export default function EventsView({ initialEvents }: EventsViewProps) {
  return (
    <section className="events-page">
      <EventsPageContent />
      <Suspense fallback={null}>
        <EventsFeedbackLoader />
      </Suspense>
      <EventList initialEvents={initialEvents} />
    </section>
  )
}
