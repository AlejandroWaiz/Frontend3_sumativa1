import { notFound } from 'next/navigation'
import { getEventById } from '@/lib/eventsStore'
import ProtectedRoute from '@/features/auth/ProtectedRoute'
import EditEventContent from './EditEventContent'

export const dynamic = 'force-dynamic'

type EditEventPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditEventPage({ params }: EditEventPageProps) {
  const { id } = await params
  const eventId = Number(id)

  if (Number.isNaN(eventId)) {
    notFound()
  }

  const event = await getEventById(eventId)

  if (!event) {
    notFound()
  }

  return (
    <ProtectedRoute allow={['admin']}>
      <EditEventContent event={event} />
    </ProtectedRoute>
  )
}
