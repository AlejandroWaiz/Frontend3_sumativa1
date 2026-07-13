import { NextResponse } from 'next/server'
import { createEvent, getEvents } from '@/lib/eventsStore'
import type { CreateEventPayload } from '@/types/event'

export async function GET() {
  const events = await getEvents()
  return NextResponse.json(events)
}

export async function POST(request: Request) {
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

    const event = await createEvent(payload)
    return NextResponse.json(event, { status: 201 })
  } catch {
    return NextResponse.json(
      { message: 'Could not create event' },
      { status: 500 },
    )
  }
}
