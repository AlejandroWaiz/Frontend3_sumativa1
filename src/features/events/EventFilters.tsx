'use client'

import { useTranslation } from 'react-i18next'
import { PRODUCERS } from '@/lib/countries'

type EventFiltersProps = {
  profile: string
  onProfileChange: (value: string) => void
}

export default function EventFilters({
  profile,
  onProfileChange,
}: EventFiltersProps) {
  const { t } = useTranslation()

  return (
    <div className="event-filters">
      <label htmlFor="profile-select">{t('events.profile')}</label>
      <select
        id="profile-select"
        value={profile}
        onChange={(event) => onProfileChange(event.target.value)}
      >
        <option value="admin">{t('events.admin')}</option>
        {PRODUCERS.map((producer) => (
          <option key={producer} value={producer}>
            {producer}
          </option>
        ))}
      </select>
    </div>
  )
}
