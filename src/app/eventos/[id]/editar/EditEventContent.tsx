'use client'

import { useTranslation } from 'react-i18next'
import EventForm from '@/features/events/EventForm'
import type { Event } from '@/types/event'

type EditEventContentProps = {
  event: Event
}

export default function EditEventContent({ event }: EditEventContentProps) {
  const { t } = useTranslation()

  return (
    <section className="form-page">
      <header className="page-header">
        <span className="eyebrow">{t('form.editEyebrow')}</span>
        <h1>{t('form.editTitle')}</h1>
        <p>{t('form.editSubtitle', { name: event.name })}</p>
      </header>
      <EventForm event={event} />
    </section>
  )
}
