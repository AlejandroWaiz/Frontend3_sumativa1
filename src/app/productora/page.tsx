import { getEvents } from '@/lib/eventsStore'
import ProducerPageClient from './ProducerPageClient'

export const dynamic = 'force-dynamic'

export default async function ProducerPage() {
  const events = await getEvents()

  return <ProducerPageClient initialEvents={events} />
}
