'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { useWallet } from '@/hooks/useWallet'
import { formatAddress } from '@/lib/utils'
import { Wallet, ChevronDown, ExternalLink, Copy, Check } from 'lucide-react'

export function WalletConnectButton() {
  const { walletInfo, isConnecting, connectWallet, disconnectWallet, switchToBaseNetwork, connectors } = useWallet()
  const [showConnectorList, setShowConnectorList] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleConnect = async (connectorId: string) => {
    try {
      await connectWallet(connectorId)
      setShowConnectorList(false)
    } catch (error) {
      console.error('Connection failed:', error)
    }
  }

  const handleDisconnect = () => {
    disconnectWallet()
  }

  const copyAddress = async () => {
    if (walletInfo.address) {
      await navigator.clipboard.writeText(walletInfo.address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const viewOnBaseScan = () => {
    if (walletInfo.address) {
      window.open(`https://basescan.org/address/${walletInfo.address}`, '_blank')
    }
  }

  if (walletInfo.isConnected) {
    return (
      <div className="relative">
        <Button
          variant="outline"
          onClick={() => setShowConnectorList(!showConnectorList)}
          className="flex items-center gap-2"
        >
          <Wallet className="h-4 w-4" />
          <span>{formatAddress(walletInfo.address)}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>

        {showConnectorList && (
          <Card className="absolute top-full mt-2 right-0 w-80 z-50">
            <CardHeader>
              <CardTitle className="text-lg">Wallet Connected</CardTitle>
              <CardDescription>
                Base Network • {walletInfo.balance ? `${walletInfo.balance} ETH` : 'Balance loading...'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-md">
                <span className="text-sm font-mono">{walletInfo.address}</span>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={copyAddress}
                    className="h-8 w-8"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={viewOnBaseScan}
                    className="h-8 w-8"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={switchToBaseNetwork}
                  className="flex-1"
                >
                  Switch to Base
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDisconnect}
                  className="flex-1"
                >
                  Disconnect
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  return (
    <div className="relative">
      <Button
        onClick={() => setShowConnectorList(!showConnectorList)}
        disabled={isConnecting}
        className="flex items-center gap-2"
      >
        <Wallet className="h-4 w-4" />
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
        <ChevronDown className="h-4 w-4" />
      </Button>

      {showConnectorList && (
        <Card className="absolute top-full mt-2 right-0 w-80 z-50">
          <CardHeader>
            <CardTitle className="text-lg">Connect Wallet</CardTitle>
            <CardDescription>
              Choose your preferred wallet to connect to RightChain
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {connectors.map((connector) => (
              <Button
                key={connector.id}
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleConnect(connector.id)}
                disabled={isConnecting}
              >
                <Wallet className="h-4 w-4 mr-2" />
                {connector.name}
              </Button>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

