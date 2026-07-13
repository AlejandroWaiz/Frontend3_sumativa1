import nextDynamic from 'next/dynamic'
import { Suspense } from 'react'
import { getEvents } from '@/lib/eventsStore'
import EventsFeedbackLoader from './EventsFeedbackLoader'
import EventsPageContent from './EventsPageContent'

export const dynamic = 'force-dynamic'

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

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <section className="events-page">
      <EventsPageContent total={events.length} />
      <Suspense fallback={null}>
        <EventsFeedbackLoader />
      </Suspense>
      <EventList initialEvents={events} />
    </section>
  )
}
