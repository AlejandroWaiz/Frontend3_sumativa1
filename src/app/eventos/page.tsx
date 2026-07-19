import { getEvents } from '@/lib/eventsStore'
import ProtectedRoute from '@/features/auth/ProtectedRoute'
import EventsView from './EventsView'

export const dynamic = 'force-dynamic'

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <ProtectedRoute>
      <EventsView initialEvents={events} />
    </ProtectedRoute>
  )
}
