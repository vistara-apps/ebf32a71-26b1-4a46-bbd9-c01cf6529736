'use client'

import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi'
import { useState, useEffect } from 'react'
import { WalletInfo } from '@/lib/types'

export function useWallet() {
  const { address, isConnected, chainId } = useAccount()
  const { connectors, connect, isPending: isConnecting } = useConnect()
  const { disconnect } = useDisconnect()
  const { data: balance } = useBalance({
    address: address,
  })

  const [walletInfo, setWalletInfo] = useState<WalletInfo>({
    address: '',
    chainId: 8453, // Base mainnet
    isConnected: false,
  })

  useEffect(() => {
    setWalletInfo({
      address: address || '',
      chainId: chainId || 8453,
      isConnected: isConnected,
      balance: balance?.formatted,
    })
  }, [address, chainId, isConnected, balance])

  const connectWallet = async (connectorId: string) => {
    try {
      const connector = connectors.find(c => c.id === connectorId)
      if (connector) {
        await connect({ connector })
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      throw error
    }
  }

  const disconnectWallet = () => {
    disconnect()
  }

  const switchToBaseNetwork = async () => {
    if (!window.ethereum) return

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x2105' }], // Base mainnet chainId
      })
    } catch (error: any) {
      // If network doesn't exist, add it
      if (error.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: '0x2105',
              chainName: 'Base',
              nativeCurrency: {
                name: 'ETH',
                symbol: 'ETH',
                decimals: 18,
              },
              rpcUrls: ['https://mainnet.base.org'],
              blockExplorerUrls: ['https://basescan.org'],
            }],
          })
        } catch (addError) {
          console.error('Failed to add Base network:', addError)
          throw addError
        }
      } else {
        console.error('Failed to switch to Base network:', error)
        throw error
      }
    }
  }

  return {
    walletInfo,
    isConnecting,
    connectWallet,
    disconnectWallet,
    switchToBaseNetwork,
    connectors,
  }
}

