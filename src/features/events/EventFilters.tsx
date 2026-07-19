'use client'

import { useTranslation } from 'react-i18next'
import type { StatusFilter } from './EventList'

type EventFiltersProps = {
  value: StatusFilter
  onChange: (value: StatusFilter) => void
}

export default function EventFilters({ value, onChange }: EventFiltersProps) {
  const { t } = useTranslation()

  return (
    <div className="event-filters">
      <label htmlFor="status-filter">{t('events.filterStatus')}</label>
      <select
        id="status-filter"
        value={value}
        onChange={(event) => onChange(event.target.value as StatusFilter)}
      >
        <option value="all">{t('events.statusAll')}</option>
        <option value="pending">{t('status.pending')}</option>
        <option value="started">{t('status.started')}</option>
        <option value="finished">{t('status.finished')}</option>
      </select>
    </div>
  )
}
