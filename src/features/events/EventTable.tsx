'use client'

import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import StatusBadge from '@/components/StatusBadge'
import { COUNTRIES } from '@/lib/countries'
import { formatDateTime, formatRegisteredAt } from '@/lib/formatters'
import type { Event } from '@/types/event'

type EventTableProps = {
  events: Event[]
  selectedId: number | null
  canManage: boolean
  onSelect: (id: number) => void
  onDelete: (id: number) => void
}

export default function EventTable({
  events,
  selectedId,
  canManage,
  onSelect,
  onDelete,
}: EventTableProps) {
  const { t, i18n } = useTranslation()

  return (
    <div className="event-table-wrap">
      <table className="event-table">
        <thead>
          <tr>
            <th>{t('events.id')}</th>
            <th>{t('form.name')}</th>
            <th>{t('events.producer')}</th>
            <th>{t('events.country')}</th>
            <th>{t('events.city')}</th>
            <th>{t('events.start')}</th>
            <th>{t('events.end')}</th>
            <th>{t('events.registeredAt')}</th>
            <th>{t('events.status')}</th>
            {canManage && <th aria-label={t('events.actions')} />}
          </tr>
        </thead>
        <tbody>
          {events.map((event) => {
            const countryLabel = COUNTRIES.find(
              (country) => country.code === event.country,
            )
            const isSelected = selectedId === event.id

            return (
              <tr
                key={event.id}
                className={isSelected ? 'is-selected' : undefined}
                onClick={canManage ? () => onSelect(event.id) : undefined}
              >
                <td>{event.id}</td>
                <td>{event.name}</td>
                <td>{event.producer}</td>
                <td>{countryLabel ? t(countryLabel.labelKey) : event.country}</td>
                <td>{event.city}</td>
                <td>
                  {formatDateTime(event.startDate, i18n.language, event.country)}
                </td>
                <td>
                  {formatDateTime(event.endDate, i18n.language, event.country)}
                </td>
                <td>
                  {formatRegisteredAt(
                    event.registeredAt,
                    i18n.language,
                    event.country,
                  )}
                </td>
                <td>
                  <StatusBadge status={event.status} />
                </td>
                {canManage && (
                  <td className="event-table__actions">
                    <button
                      type="button"
                      className="button button--ghost button--small"
                      aria-pressed={isSelected}
                      onClick={(clickEvent) => {
                        clickEvent.stopPropagation()
                        onSelect(event.id)
                      }}
                    >
                      {isSelected ? t('events.selected') : t('events.select')}
                    </button>
                    <Link
                      href={`/eventos/${event.id}/editar`}
                      className="button button--ghost button--small"
                      onClick={(clickEvent) => clickEvent.stopPropagation()}
                      aria-label={`${t('events.edit')} ${event.name}`}
                    >
                      {t('events.edit')}
                    </Link>
                    <button
                      type="button"
                      className="button button--danger button--small"
                      aria-label={`${t('events.delete')} ${event.name}`}
                      onClick={(clickEvent) => {
                        clickEvent.stopPropagation()
                        onDelete(event.id)
                      }}
                    >
                      {t('events.delete')}
                    </button>
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
