import nextDynamic from 'next/dynamic'
import { getEvents } from '@/lib/eventsStore'
import HomeContent from './HomeContent'

export const dynamic = 'force-dynamic'

const EventSummary = nextDynamic(
  () => import('@/features/events/EventSummary'),
  {
    loading: () => (
      <section className="summary-grid">
        {Array.from({ length: 3 }).map((_, index) => (
          <article key={index} className="summary-card skeleton-card">
            <div className="skeleton-line skeleton-line--short" />
            <div className="skeleton-line skeleton-line--medium" />
          </article>
        ))}
      </section>
    ),
  },
)

export default async function HomePage() {
  const events = await getEvents()

  return (
    <section className="home-page">
      <HomeContent />
      <EventSummary events={events} />
    </section>
  )
}
