import fs from 'node:fs/promises'
import path from 'node:path'
import { INITIAL_EVENT_ID } from './countries'
import type { CreateEventPayload, Event } from '@/types/event'

const DATA_DIR = path.join(process.cwd(), 'data')
const DATA_FILE = path.join(DATA_DIR, 'events.json')

async function ensureDataFile() {
  await fs.mkdir(DATA_DIR, { recursive: true })

  try {
    await fs.access(DATA_FILE)
  } catch {
    await fs.writeFile(DATA_FILE, '[]', 'utf-8')
  }
}

async function readEventsFile(): Promise<Event[]> {
  await ensureDataFile()
  const raw = await fs.readFile(DATA_FILE, 'utf-8')
  const parsed = JSON.parse(raw) as Event[]
  return Array.isArray(parsed) ? parsed : []
}

async function writeEventsFile(events: Event[]) {
  await ensureDataFile()
  await fs.writeFile(DATA_FILE, JSON.stringify(events, null, 2), 'utf-8')
}

export async function getEvents(): Promise<Event[]> {
  const events = await readEventsFile()
  return events.sort((a, b) => b.id - a.id)
}

export async function getEventById(id: number): Promise<Event | null> {
  const events = await readEventsFile()
  return events.find((event) => event.id === id) ?? null
}

export async function updateEvent(
  id: number,
  payload: CreateEventPayload,
): Promise<Event | null> {
  const events = await readEventsFile()
  const index = events.findIndex((event) => event.id === id)

  if (index === -1) {
    return null
  }

  const updated: Event = {
    ...events[index],
    ...payload,
    id: events[index].id,
    registeredAt: events[index].registeredAt,
  }

  events[index] = updated
  await writeEventsFile(events)
  return updated
}

export async function createEvent(payload: CreateEventPayload): Promise<Event> {
  const events = await readEventsFile()
  const nextId =
    events.length > 0
      ? Math.max(...events.map((event) => event.id)) + 1
      : INITIAL_EVENT_ID

  if (events.some((event) => event.id === nextId)) {
    throw new Error('Duplicate event id')
  }

  const event: Event = {
    id: nextId,
    ...payload,
    registeredAt: new Date().toISOString(),
  }

  events.push(event)
  await writeEventsFile(events)
  return event
}

export async function deleteEvent(id: number): Promise<boolean> {
  const events = await readEventsFile()
  const filtered = events.filter((event) => event.id !== id)

  if (filtered.length === events.length) {
    return false
  }

  await writeEventsFile(filtered)
  return true
}
