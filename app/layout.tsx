import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'RightChain - Your Pocket Legal Shield',
  description: 'Empowers individuals with state-specific legal rights and on-demand smart contract generation for real-time protection.',
  keywords: 'legal rights, smart contracts, legal protection, blockchain law',
  authors: [{ name: 'RightChain' }],
  openGraph: {
    title: 'RightChain - Your Pocket Legal Shield',
    description: 'Empowers individuals with state-specific legal rights and on-demand smart contract generation for real-time protection.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
