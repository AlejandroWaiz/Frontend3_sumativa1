import type { CreateEventPayload, Event } from '@/types/event'

const API_BASE = '/api/events'

export async function fetchEvents(): Promise<Event[]> {
  const response = await fetch(API_BASE, { cache: 'no-store' })

  if (!response.ok) {
    throw new Error('Failed to fetch events')
  }

  return response.json()
}

export async function createEvent(payload: CreateEventPayload): Promise<Event> {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.message || 'Failed to create event')
  }

  return response.json()
}

export async function fetchEvent(id: number): Promise<Event> {
  const response = await fetch(`${API_BASE}/${id}`, { cache: 'no-store' })

  if (!response.ok) {
    throw new Error('Failed to fetch event')
  }

  return response.json()
}

export async function updateEvent(
  id: number,
  payload: CreateEventPayload,
): Promise<Event> {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.message || 'Failed to update event')
  }

  return response.json()
}

export async function deleteEvent(id: number): Promise<void> {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Failed to delete event')
  }
}
