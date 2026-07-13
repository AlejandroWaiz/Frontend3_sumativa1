'use client'

import { useEffect, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { useTranslation } from 'react-i18next'
import SkeletonCard from '@/components/SkeletonCard'
import EventFilters from './EventFilters'
import { filterEventsByProfile } from '@/lib/formatters'
import { deleteEvent as deleteEventRequest } from '@/services/eventsApi'
import type { Event } from '@/types/event'

const EventTable = dynamic(() => import('./EventTable'), {
  loading: () => (
    <div className="skeleton-grid">
      {Array.from({ length: 2 }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  ),
})

const LOADING_DELAY = 3000

type EventListProps = {
  initialEvents: Event[]
  initialProfile?: string
  showFilters?: boolean
}

export default function EventList({
  initialEvents,
  initialProfile = 'admin',
  showFilters = true,
}: EventListProps) {
  const { t } = useTranslation()
  const [events, setEvents] = useState(initialEvents)
  const [profile, setProfile] = useState(initialProfile)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), LOADING_DELAY)
    return () => window.clearTimeout(timer)
  }, [])

  const visibleEvents = useMemo(
    () => filterEventsByProfile(events, profile),
    [events, profile],
  )

  function handleSelect(id: number) {
    setSelectedId(id)
    setFeedback('')
  }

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

  return (
    <section className="event-list-panel">
      {showFilters && (
        <EventFilters profile={profile} onProfileChange={setProfile} />
      )}

      {feedback && <p className="feedback feedback--error">{feedback}</p>}

      {loading ? (
        <div className="skeleton-grid" aria-live="polite">
          {Array.from({ length: 3 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : visibleEvents.length === 0 ? (
        <p className="empty-state">{t('events.empty')}</p>
      ) : (
        <EventTable
          events={visibleEvents}
          selectedId={selectedId}
          onSelect={handleSelect}
          onDelete={handleDelete}
        />
      )}
    </section>
  )
}
