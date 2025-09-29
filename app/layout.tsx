import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from '@/lib/wallet'

export const metadata: Metadata = {
  title: 'RightChain - Your Pocket Legal Shield',
  description: 'Empowers individuals with state-specific legal rights and on-demand smart contract generation for real-time protection.',
}

const queryClient = new QueryClient()

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ErrorBoundary>
          <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
              <ThemeProvider defaultTheme="base">
                {children}
              </ThemeProvider>
            </QueryClientProvider>
          </WagmiProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
