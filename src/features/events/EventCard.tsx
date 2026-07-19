'use client'

import { useTranslation } from 'react-i18next'
import StatusBadge from '@/components/StatusBadge'
import { COUNTRIES } from '@/lib/countries'
import { formatDateTime } from '@/lib/formatters'
import type { Event } from '@/types/event'

type EventCardProps = {
  event: Event
}

export default function EventCard({ event }: EventCardProps) {
  const { t, i18n } = useTranslation()
  const countryLabel = COUNTRIES.find((country) => country.code === event.country)

  return (
    <article className="event-card">
      <div className="event-card__head">
        <div>
          <span className="event-card__id">
            {t('events.id')} {event.id}
          </span>
          <h3>{event.name}</h3>
        </div>
        <StatusBadge status={event.status} />
      </div>

      <dl className="event-card__meta">
        <div>
          <dt>{t('events.producer')}</dt>
          <dd>{event.producer}</dd>
        </div>
        <div>
          <dt>{t('events.country')}</dt>
          <dd>{countryLabel ? t(countryLabel.labelKey) : event.country}</dd>
        </div>
        <div>
          <dt>{t('events.city')}</dt>
          <dd>{event.city}</dd>
        </div>
        <div>
          <dt>{t('events.start')}</dt>
          <dd>{formatDateTime(event.startDate, i18n.language, event.country)}</dd>
        </div>
        <div>
          <dt>{t('events.end')}</dt>
          <dd>{formatDateTime(event.endDate, i18n.language, event.country)}</dd>
        </div>
        <div>
          <dt>{t('events.registeredAt')}</dt>
          <dd>{formatDateTime(event.registeredAt, i18n.language, event.country)}</dd>
        </div>
      </dl>
    </article>
  )
}
