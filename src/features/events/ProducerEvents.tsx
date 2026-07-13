'use client'

import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SkeletonCard from '@/components/SkeletonCard'
import EventCard from './EventCard'
import { filterEventsByProfile } from '@/lib/formatters'
import { deleteEvent as deleteEventRequest } from '@/services/eventsApi'
import type { Event } from '@/types/event'

const LOADING_DELAY = 3000

type ProducerEventsProps = {
  initialEvents: Event[]
  producer: string
}

export default function ProducerEvents({
  initialEvents,
  producer,
}: ProducerEventsProps) {
  const { t } = useTranslation()
  const [events, setEvents] = useState(initialEvents)
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), LOADING_DELAY)
    return () => window.clearTimeout(timer)
  }, [])

  const visibleEvents = useMemo(
    () => filterEventsByProfile(events, producer),
    [events, producer],
  )

  async function handleDelete(id: number) {
    if (selectedId !== id) {
      setFeedback(t('validation.selectEventToDelete'))
      return
    }

    const confirmed = window.confirm(`${t('events.deleteConfirm')}.`)

    if (!confirmed) {
      return
    }

    try {
      await deleteEventRequest(id)
      setEvents((current) => current.filter((event) => event.id !== id))
      setSelectedId((current) => (current === id ? null : current))
      setFeedback('')
    } catch {
      setFeedback(t('events.errorDelete'))
    }
  }

  if (loading) {
    return (
      <div className="skeleton-grid" aria-live="polite">
        {Array.from({ length: 2 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    )
  }

  if (visibleEvents.length === 0) {
    return <p className="empty-state">{t('events.empty')}</p>
  }

  return (
    <>
      {feedback && <p className="feedback feedback--error">{feedback}</p>}
      <div className="event-grid">
      {visibleEvents.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          selected={selectedId === event.id}
          onSelect={setSelectedId}
          onDelete={handleDelete}
        />
      ))}
      </div>
    </>
  )
}
