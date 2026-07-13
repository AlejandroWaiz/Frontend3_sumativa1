'use client'

import dynamic from 'next/dynamic'

const EventsFeedback = dynamic(() => import('./EventsFeedback'), {
  ssr: false,
})

export default function EventsFeedbackLoader() {
  return <EventsFeedback />
}
