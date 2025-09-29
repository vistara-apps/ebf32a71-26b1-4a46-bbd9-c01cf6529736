import { http, createConfig } from 'wagmi'
import { base } from 'wagmi/chains'
import { coinbaseWallet, metaMask, walletConnect } from 'wagmi/connectors'

const projectId = 'rightchain-wallet-connect' // Replace with your WalletConnect project ID

export const config = createConfig({
  chains: [base],
  connectors: [
    coinbaseWallet({
      appName: 'RightChain',
      appLogoUrl: '/favicon.ico',
    }),
    metaMask(),
    walletConnect({
      projectId,
    }),
  ],
  transports: {
    [base.id]: http(),
  },
})

declare module 'wagmi' {
  interface Register {
    config: typeof config
  }
}

