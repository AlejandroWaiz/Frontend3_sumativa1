'use client'

import { useTranslation } from 'react-i18next'
import type { EventStatus } from '@/types/event'

const STATUS_CLASS: Record<EventStatus, string> = {
  pending: 'status-badge--pending',
  started: 'status-badge--started',
  finished: 'status-badge--finished',
}

export default function StatusBadge({ status }: { status: EventStatus }) {
  const { t } = useTranslation()

  return (
    <span className={`status-badge ${STATUS_CLASS[status]}`}>
      {t(`status.${status}`)}
    </span>
  )
}
