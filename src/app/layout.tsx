import type { Metadata } from 'next'
import AppHeader from '@/components/AppHeader'
import { I18nProvider } from '@/i18n/provider'
import './globals.css'

export const metadata: Metadata = {
  title: 'West Panoramix',
  description: 'Gestión de eventos internacionales',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body>
        <I18nProvider>
          <AppHeader />
          <main className="page-shell">{children}</main>
        </I18nProvider>
      </body>
    </html>
  )
}
