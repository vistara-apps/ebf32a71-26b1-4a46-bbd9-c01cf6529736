'use client';

import { useState } from 'react';
import { useWallet } from '@/hooks/useWallet';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { formatAddress } from '@/lib/utils';
import { Wallet, ChevronDown, ExternalLink, Copy, Check } from 'lucide-react';
import { BASE_CHAIN } from '@/lib/wallet';

interface WalletConnectButtonProps {
  variant?: 'default' | 'compact';
  className?: string;
}

export function WalletConnectButton({ variant = 'default', className }: WalletConnectButtonProps) {
  const { isConnected, address, chainId, isConnecting, error, connect, disconnect, switchToBase } = useWallet();
  const [showDropdown, setShowDropdown] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleViewOnBaseScan = () => {
    if (address) {
      window.open(`https://basescan.org/address/${address}`, '_blank');
    }
  };

  if (variant === 'compact') {
    if (isConnected && address) {
      return (
        <div className="relative">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center space-x-2"
          >
            <Wallet className="h-4 w-4" />
            <span>{formatAddress(address)}</span>
            <ChevronDown className="h-4 w-4" />
          </Button>

          {showDropdown && (
            <Card className="absolute right-0 top-full mt-2 w-64 z-50">
              <CardContent className="p-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Address</span>
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleCopyAddress}
                        className="h-6 w-6 p-0"
                      >
                        {copied ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleViewOnBaseScan}
                        className="h-6 w-6 p-0"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">
                    {address}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Network</span>
                    <span className="text-sm text-muted-foreground">
                      {chainId === BASE_CHAIN.id ? 'Base' : 'Unknown'}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={disconnect}
                    className="w-full"
                  >
                    Disconnect
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      );
    }

    return (
      <Button
        variant="primary"
        size="sm"
        onClick={() => connect('metaMask')}
        loading={isConnecting}
        className="flex items-center space-x-2"
      >
        <Wallet className="h-4 w-4" />
        <span>Connect Wallet</span>
      </Button>
    );
  }

  // Default variant
  if (isConnected && address) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wallet className="h-5 w-5" />
            <span>Wallet Connected</span>
          </CardTitle>
          <CardDescription>
            Your wallet is connected and ready to use
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Address</span>
            <div className="flex space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyAddress}
                className="h-8 w-8 p-0"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleViewOnBaseScan}
                className="h-8 w-8 p-0"
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="rounded-md bg-muted p-3">
            <p className="text-sm font-mono break-all">{address}</p>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Network</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                {chainId === BASE_CHAIN.id ? 'Base' : 'Unknown Network'}
              </span>
              {chainId !== BASE_CHAIN.id && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={switchToBase}
                >
                  Switch to Base
                </Button>
              )}
            </div>
          </div>

          <Button
            variant="outline"
            onClick={disconnect}
            className="w-full"
          >
            Disconnect Wallet
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Not connected state
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Wallet className="h-5 w-5" />
          <span>Connect Your Wallet</span>
        </CardTitle>
        <CardDescription>
          Connect your wallet to access RightChain's legal protection features
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="rounded-md bg-destructive/10 p-3">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        <div className="space-y-2">
          <Button
            variant="primary"
            onClick={() => connect('metaMask')}
            loading={isConnecting}
            fullWidth
            className="justify-start"
          >
            <img
              src="/metamask-logo.svg"
              alt="MetaMask"
              className="mr-2 h-5 w-5"
              onError={(e) => {
                // Fallback if logo doesn't exist
                e.currentTarget.style.display = 'none';
              }}
            />
            Connect MetaMask
          </Button>

          <Button
            variant="outline"
            onClick={() => connect('coinbaseWallet')}
            loading={isConnecting}
            fullWidth
            className="justify-start"
          >
            <img
              src="/coinbase-logo.svg"
              alt="Coinbase Wallet"
              className="mr-2 h-5 w-5"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            Connect Coinbase Wallet
          </Button>

          <Button
            variant="outline"
            onClick={() => connect('walletConnect')}
            loading={isConnecting}
            fullWidth
            className="justify-start"
          >
            <Wallet className="mr-2 h-5 w-5" />
            Connect WalletConnect
          </Button>
        </div>

        <div className="text-xs text-muted-foreground">
          By connecting your wallet, you agree to our Terms of Service and Privacy Policy.
        </div>
      </CardContent>
    </Card>
  );
}

