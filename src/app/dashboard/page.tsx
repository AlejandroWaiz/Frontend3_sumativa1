import { getEvents } from '@/lib/eventsStore'
import DashboardContent from './DashboardContent'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const events = await getEvents()

  return <DashboardContent initialEvents={events} />
}
