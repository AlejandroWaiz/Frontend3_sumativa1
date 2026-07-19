'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useTranslation } from 'react-i18next'

export default function EventsFeedback() {
  const searchParams = useSearchParams()
  const { t } = useTranslation()
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (searchParams.get('created') === '1') {
      setMessage(t('events.successCreate'))
    } else if (searchParams.get('updated') === '1') {
      setMessage(t('events.successUpdate'))
    }
  }, [searchParams, t])

  if (!message) {
    return null
  }

  return <p className="feedback feedback--success">{message}</p>
}
