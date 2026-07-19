'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { useAuth } from './AuthContext'
import type { Role } from './roles'

type ProtectedRouteProps = {
  children: React.ReactNode
  allow?: Role[]
}

export default function ProtectedRoute({ children, allow }: ProtectedRouteProps) {
  const { ready, isAuthenticated, role } = useAuth()
  const router = useRouter()
  const { t } = useTranslation()

  const roleAllowed = !allow || (role ? allow.includes(role) : false)

  useEffect(() => {
    if (!ready) {
      return
    }

    if (!isAuthenticated) {
      router.replace('/login')
      return
    }

    if (!roleAllowed) {
      router.replace('/dashboard')
    }
  }, [ready, isAuthenticated, roleAllowed, router])

  if (!ready || !isAuthenticated || !roleAllowed) {
    return (
      <div className="auth-gate" role="status" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        <p>{t('auth.checking')}</p>
      </div>
    )
  }

  return <>{children}</>
}
