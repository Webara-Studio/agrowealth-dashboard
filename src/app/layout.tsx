import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Agrowealth DAO — Cooperative Transparency Portal',
  description: 'On-chain transparency, profit distributions, and governance for Agrowealth Cooperative Society Limited',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
