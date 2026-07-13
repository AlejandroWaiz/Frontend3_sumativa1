import { NextResponse } from 'next/server'
import { deleteEvent } from '@/lib/eventsStore'

type RouteContext = {
  params: Promise<{ id: string }>
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params
  const eventId = Number(id)

  if (Number.isNaN(eventId)) {
    return NextResponse.json({ message: 'Invalid id' }, { status: 400 })
  }

  const removed = await deleteEvent(eventId)

  if (!removed) {
    return NextResponse.json({ message: 'Event not found' }, { status: 404 })
  }

  return NextResponse.json({ ok: true })
}
