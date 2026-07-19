'use client'

import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import EventCard from './EventCard'
import type { Event } from '@/types/event'

type ProducerEventsProps = {
  initialEvents: Event[]
  producer: string
}

export default function ProducerEvents({
  initialEvents,
  producer,
}: ProducerEventsProps) {
  const { t } = useTranslation()

  const visibleEvents = useMemo(
    () => initialEvents.filter((event) => event.producer === producer),
    [initialEvents, producer],
  )

  if (visibleEvents.length === 0) {
    return <p className="empty-state">{t('events.empty')}</p>
  }

  return (
    <div className="event-grid">
      {visibleEvents.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}
