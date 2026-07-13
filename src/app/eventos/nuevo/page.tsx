import dynamic from 'next/dynamic'
import NewEventContent from './NewEventContent'

const EventForm = dynamic(() => import('@/features/events/EventForm'), {
  loading: () => (
    <div className="form-skeleton">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="skeleton-line" />
      ))}
    </div>
  ),
})

export default function NewEventPage() {
  return (
    <section className="form-page">
      <NewEventContent />
      <EventForm />
    </section>
  )
}
