export type EventStatus = 'pending' | 'started' | 'finished'

export interface Event {
  id: number
  name: string
  address: string
  country: string
  city: string
  producer: string
  startDate: string
  endDate: string
  registeredAt: string
  status: EventStatus
}

export interface CreateEventPayload {
  name: string
  address: string
  country: string
  city: string
  producer: string
  startDate: string
  endDate: string
  status: EventStatus
}

export type ProfileOption = 'admin' | string

export interface EventFormValues {
  name: string
  address: string
  country: string
  city: string
  producer: string
  startDate: string
  endDate: string
  status: EventStatus
}
