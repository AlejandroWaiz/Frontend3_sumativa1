'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import dynamic from 'next/dynamic'
import { useAuth } from '@/features/auth/AuthContext'

const LanguageSwitcher = dynamic(() => import('./LanguageSwitcher'), {
  ssr: false,
  loading: () => <span className="lang-placeholder" />,
})

export default function AppHeader() {
  const pathname = usePathname()
  const { t } = useTranslation()
  const { isAuthenticated, user, role, logout } = useAuth()

  const links = [
    { href: '/dashboard', label: t('nav.dashboard'), show: isAuthenticated },
    { href: '/eventos', label: t('nav.events'), show: isAuthenticated },
    {
      href: '/eventos/nuevo',
      label: t('nav.create'),
      show: isAuthenticated && role === 'admin',
    },
    { href: '/productora', label: t('nav.producer'), show: isAuthenticated },
  ].filter((link) => link.show)

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link href={isAuthenticated ? '/dashboard' : '/'} className="brand">
          <span className="brand__mark">WP</span>
          <div>
            <strong>{t('brand')}</strong>
            <span>{t('tagline')}</span>
          </div>
        </Link>

        {links.length > 0 && (
          <nav className="app-nav" aria-label={t('nav.aria')}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={pathname === link.href ? 'is-active' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="app-header__end">
          <LanguageSwitcher />
          {isAuthenticated && user && (
            <div className="user-chip">
              <div className="user-chip__info">
                <strong>{user.name}</strong>
                <span>
                  {role === 'admin' ? t('events.admin') : t('nav.producer')}
                </span>
                {user.email && (
                  <span className="user-chip__email">{user.email}</span>
                )}
              </div>
              <button
                type="button"
                className="button button--ghost button--small"
                onClick={logout}
                aria-label={t('auth.logout')}
              >
                {t('auth.logout')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
