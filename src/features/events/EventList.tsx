'use client'

import { useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { useTranslation } from 'react-i18next'
import SkeletonCard from '@/components/SkeletonCard'
import EventFilters from './EventFilters'
import { useAuth } from '@/features/auth/AuthContext'
import { deleteEvent as deleteEventRequest } from '@/services/eventsApi'
import type { Event, EventStatus } from '@/types/event'

const EventTable = dynamic(() => import('./EventTable'), {
  loading: () => (
    <div className="skeleton-grid">
      {Array.from({ length: 2 }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  ),
})

export type StatusFilter = 'all' | EventStatus

type EventListProps = {
  initialEvents: Event[]
}

export default function EventList({ initialEvents }: EventListProps) {
  const { t } = useTranslation()
  const { role, producer } = useAuth()
  const [events, setEvents] = useState(initialEvents)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [feedback, setFeedback] = useState('')

  const canManage = role === 'admin'

  const visibleEvents = useMemo(() => {
    const scoped = canManage
      ? events
      : events.filter((event) => event.producer === producer)

    if (statusFilter === 'all') {
      return scoped
    }

    return scoped.filter((event) => event.status === statusFilter)
  }, [events, canManage, producer, statusFilter])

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
      <EventFilters value={statusFilter} onChange={setStatusFilter} />

      {feedback && <p className="feedback feedback--error">{feedback}</p>}

      {visibleEvents.length === 0 ? (
        <p className="empty-state">{t('events.empty')}</p>
      ) : (
        <EventTable
          events={visibleEvents}
          selectedId={selectedId}
          canManage={canManage}
          onSelect={handleSelect}
          onDelete={handleDelete}
        />
      )}
    </section>
  )
}
