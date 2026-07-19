import { NextResponse } from 'next/server'
import { deleteEvent, getEventById, updateEvent } from '@/lib/eventsStore'
import type { CreateEventPayload } from '@/types/event'

type RouteContext = {
  params: Promise<{ id: string }>
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params
  const eventId = Number(id)

  if (Number.isNaN(eventId)) {
    return NextResponse.json({ message: 'Invalid id' }, { status: 400 })
  }

  const event = await getEventById(eventId)

  if (!event) {
    return NextResponse.json({ message: 'Event not found' }, { status: 404 })
  }

  return NextResponse.json(event)
}

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params
  const eventId = Number(id)

  if (Number.isNaN(eventId)) {
    return NextResponse.json({ message: 'Invalid id' }, { status: 400 })
  }

  try {
    const payload = (await request.json()) as CreateEventPayload

    if (
      !payload.name ||
      !payload.address ||
      !payload.country ||
      !payload.city ||
      !payload.producer ||
      !payload.startDate ||
      !payload.endDate ||
      !payload.status
    ) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 },
      )
    }

    const updated = await updateEvent(eventId, payload)

    if (!updated) {
      return NextResponse.json({ message: 'Event not found' }, { status: 404 })
    }

    return NextResponse.json(updated)
  } catch {
    return NextResponse.json(
      { message: 'Could not update event' },
      { status: 500 },
    )
  }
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
