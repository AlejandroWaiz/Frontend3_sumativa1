'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/features/auth/AuthContext'

const DEV_ACCOUNTS = [
  { email: 'admin@westpanoramix.com', name: 'Camila Rivas', tag: 'admin' },
  { email: 'gamboa@westpanoramix.com', name: 'Gamboa Producciones', tag: 'producer' },
  { email: 'andes@westpanoramix.com', name: 'Andes Live', tag: 'producer' },
  { email: 'nova@westpanoramix.com', name: 'Nova Stage', tag: 'producer' },
  { email: 'pacifico@westpanoramix.com', name: 'Pacífico Eventos', tag: 'producer' },
] as const

export default function LoginPage() {
  const { t } = useTranslation()
  const router = useRouter()
  const { ready, isAuthenticated, usingAzure, loginWithMicrosoft, loginAsDev } =
    useAuth()

  useEffect(() => {
    if (ready && isAuthenticated) {
      router.replace('/dashboard')
    }
  }, [ready, isAuthenticated, router])

  return (
    <section className="login-page">
      <div className="login-card">
        <span className="eyebrow">{t('brand')}</span>
        <h1>{t('auth.loginTitle')}</h1>
        <p>{t('auth.loginSubtitle')}</p>

        <button
          type="button"
          className="button button--microsoft"
          onClick={loginWithMicrosoft}
          disabled={!usingAzure}
        >
          <span className="ms-logo" aria-hidden="true">
            <i /><i /><i /><i />
          </span>
          {t('auth.microsoft')}
        </button>

        {!usingAzure && (
          <div className="login-dev">
            <div className="login-divider">
              <span>{t('auth.devTitle')}</span>
            </div>
            <p className="login-dev__hint">{t('auth.devHint')}</p>
            <ul className="login-accounts">
              {DEV_ACCOUNTS.map((account) => (
                <li key={account.email}>
                  <button
                    type="button"
                    className="login-account"
                    onClick={() => loginAsDev(account.email, account.name)}
                  >
                    <span className="login-account__name">{account.name}</span>
                    <span className="login-account__meta">
                      {account.tag === 'admin'
                        ? t('events.admin')
                        : t('nav.producer')}
                      {' · '}
                      {account.email}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
