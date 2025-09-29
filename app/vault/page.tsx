'use client';

import { useState } from 'react';
import { AppShell, AppShellHeader, AppShellMain } from '@/components/AppShell';
import { WalletConnectButton } from '@/components/WalletConnectButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useWallet } from '@/hooks/useWallet';
import { Database, FileText, Shield, Download, Eye, Trash2, ArrowLeft, Lock } from 'lucide-react';
import Link from 'next/link';

// Mock data for demonstration
const mockVaultItems = [
  {
    id: '1',
    type: 'contract',
    title: 'Consent Revocation Notice',
    description: 'Formal revocation of consent for searches and recordings',
    createdAt: new Date('2024-01-15'),
    status: 'signed',
    txHash: '0x1234...abcd',
    ipfsHash: 'Qm123...xyz',
  },
  {
    id: '2',
    type: 'kyr',
    title: 'California Police Interaction Rights',
    description: 'Saved legal rights for police interactions in California',
    createdAt: new Date('2024-01-10'),
    status: 'saved',
  },
  {
    id: '3',
    type: 'contract',
    title: 'Evidence Preservation Notice',
    description: 'Notice to preserve evidence related to incident',
    createdAt: new Date('2024-01-08'),
    status: 'deployed',
    txHash: '0x5678...efgh',
    ipfsHash: 'Qm456...abc',
  },
];

export default function VaultPage() {
  const { isConnected } = useWallet();
  const [vaultItems, setVaultItems] = useState(mockVaultItems);
  const [selectedItem, setSelectedItem] = useState<typeof mockVaultItems[0] | null>(null);

  if (!isConnected) {
    return (
      <AppShell>
        <AppShellHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Database className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">RightChain</h1>
            </div>
          </div>
        </AppShellHeader>
        <AppShellMain>
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="w-full max-w-md space-y-8">
              <div className="text-center">
                <Database className="mx-auto h-16 w-16 text-primary" />
                <h1 className="mt-4 text-3xl font-bold">Connect Your Wallet</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                  Connect your wallet to access your secure legal vault
                </p>
              </div>
              <WalletConnectButton />
            </div>
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  const handleViewItem = (item: typeof mockVaultItems[0]) => {
    setSelectedItem(item);
  };

  const handleDownloadItem = (item: typeof mockVaultItems[0]) => {
    // In a real app, this would download the actual document
    alert(`Downloading ${item.title}`);
  };

  const handleDeleteItem = (itemId: string) => {
    setVaultItems(prev => prev.filter(item => item.id !== itemId));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'signed': return 'text-blue-600 bg-blue-50';
      case 'deployed': return 'text-green-600 bg-green-50';
      case 'saved': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (type: string) => {
    switch (type) {
      case 'contract': return FileText;
      case 'kyr': return Shield;
      default: return FileText;
    }
  };

  if (selectedItem) {
    const Icon = getStatusIcon(selectedItem.type);

    return (
      <AppShell>
        <AppShellHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Database className="h-8 w-8 text-primary" />
              <Button variant="ghost" size="sm" onClick={() => setSelectedItem(null)}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Vault
              </Button>
            </div>
            <WalletConnectButton variant="compact" />
          </div>
        </AppShellHeader>

        <AppShellMain>
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-3">
                <Icon className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-3xl font-bold">{selectedItem.title}</h1>
                  <p className="text-lg text-muted-foreground">{selectedItem.description}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Document Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Type:</span>
                    <span className="text-sm text-muted-foreground capitalize">{selectedItem.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Status:</span>
                    <span className={`text-sm px-2 py-1 rounded-full ${getStatusColor(selectedItem.status)}`}>
                      {selectedItem.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Created:</span>
                    <span className="text-sm text-muted-foreground">
                      {selectedItem.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                  {selectedItem.txHash && (
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Transaction:</span>
                      <span className="text-sm text-muted-foreground font-mono">
                        {selectedItem.txHash}
                      </span>
                    </div>
                  )}
                  {selectedItem.ipfsHash && (
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">IPFS Hash:</span>
                      <span className="text-sm text-muted-foreground font-mono">
                        {selectedItem.ipfsHash}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button onClick={() => handleDownloadItem(selectedItem)} className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Download Document
                  </Button>

                  {selectedItem.txHash && (
                    <Button
                      variant="outline"
                      onClick={() => window.open(`https://basescan.org/tx/${selectedItem.txHash}`, '_blank')}
                      className="w-full"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      View on BaseScan
                    </Button>
                  )}

                  {selectedItem.ipfsHash && (
                    <Button
                      variant="outline"
                      onClick={() => window.open(`https://gateway.pinata.cloud/ipfs/${selectedItem.ipfsHash}`, '_blank')}
                      className="w-full"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      View on IPFS
                    </Button>
                  )}

                  <Button
                    variant="destructive"
                    onClick={() => {
                      handleDeleteItem(selectedItem.id);
                      setSelectedItem(null);
                    }}
                    className="w-full"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Document
                  </Button>
                </CardContent>
              </Card>
            </div>

            {selectedItem.type === 'contract' && (
              <Card>
                <CardHeader>
                  <CardTitle>Contract Preview</CardTitle>
                  <CardDescription>
                    This is a preview of your signed smart contract
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md bg-muted p-4 max-h-96 overflow-y-auto">
                    <pre className="whitespace-pre-wrap text-sm font-mono">
{`SMART CONTRACT - ${selectedItem.title}

This contract was created and signed using RightChain's smart contract generator.

Contract Type: ${selectedItem.title}
Created: ${selectedItem.createdAt.toLocaleDateString()}
Status: ${selectedItem.status.toUpperCase()}

${selectedItem.txHash ? `Transaction Hash: ${selectedItem.txHash}` : ''}
${selectedItem.ipfsHash ? `IPFS Hash: ${selectedItem.ipfsHash}` : ''}

This document serves as legal proof of the contract terms and execution.
All parties acknowledge the binding nature of this smart contract.`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <AppShellHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Database className="h-8 w-8 text-primary" />
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          <WalletConnectButton variant="compact" />
        </div>
      </AppShellHeader>

      <AppShellMain>
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Legal Vault</h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Your secure repository for legal documents and smart contracts
              </p>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Lock className="h-4 w-4" />
              <span>End-to-end encrypted</span>
            </div>
          </div>

          {vaultItems.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Database className="mx-auto h-16 w-16 text-muted-foreground" />
                <h3 className="mt-4 text-xl font-semibold">Your vault is empty</h3>
                <p className="mt-2 text-muted-foreground">
                  Start by creating your first smart contract or saving legal rights information.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contracts">
                    <Button>
                      <FileText className="mr-2 h-4 w-4" />
                      Create Contract
                    </Button>
                  </Link>
                  <Link href="/kyr">
                    <Button variant="outline">
                      <Shield className="mr-2 h-4 w-4" />
                      Know Your Rights
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {vaultItems.map((item) => {
                const Icon = getStatusIcon(item.type);
                return (
                  <Card key={item.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <Icon className="h-6 w-6 text-primary" />
                          <div>
                            <CardTitle className="text-lg">{item.title}</CardTitle>
                            <CardDescription className="line-clamp-2">
                              {item.description}
                            </CardDescription>
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="text-sm text-muted-foreground">
                          Created: {item.createdAt.toLocaleDateString()}
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewItem(item)}
                            className="flex-1"
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDownloadItem(item)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Vault Stats */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-2xl font-bold">
                      {vaultItems.filter(item => item.type === 'contract').length}
                    </p>
                    <p className="text-sm text-muted-foreground">Contracts</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Shield className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-2xl font-bold">
                      {vaultItems.filter(item => item.type === 'kyr').length}
                    </p>
                    <p className="text-sm text-muted-foreground">Saved Rights</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Database className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-2xl font-bold">
                      {vaultItems.filter(item => item.status === 'deployed').length}
                    </p>
                    <p className="text-sm text-muted-foreground">On-Chain</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Lock className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="text-2xl font-bold">100%</p>
                    <p className="text-sm text-muted-foreground">Secure</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AppShellMain>
    </AppShell>
  );
}

