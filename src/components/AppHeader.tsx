'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import dynamic from 'next/dynamic'

const LanguageSwitcher = dynamic(() => import('./LanguageSwitcher'), {
  ssr: false,
  loading: () => <span className="lang-placeholder" />,
})

export default function AppHeader() {
  const pathname = usePathname()
  const { t } = useTranslation()

  const links = [
    { href: '/', label: t('nav.home') },
    { href: '/eventos', label: t('nav.events') },
    { href: '/eventos/nuevo', label: t('nav.create') },
    { href: '/productora', label: t('nav.producer') },
  ]

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link href="/" className="brand">
          <span className="brand__mark">WP</span>
          <div>
            <strong>{t('brand')}</strong>
            <span>{t('tagline')}</span>
          </div>
        </Link>

        <nav className="app-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? 'is-active' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  )
}
