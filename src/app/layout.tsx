import './globals.css'
import type { Metadata } from 'next'
import { PreloadResources } from './preload-resources'
import { AppInsightsProvider } from '@/components/instrumentation/AppInsightsProvider'

export const metadata: Metadata = {
  title: 'MSC Intramuros Interconnect | General Assembly 2026',
  description:
    'Join the Microsoft Student Community - Intramuros for the Interconnect General Assembly on December 14, 2026.'
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <PreloadResources />
      <body>
        <AppInsightsProvider>{children}</AppInsightsProvider>
      </body>
    </html>
  )
}
