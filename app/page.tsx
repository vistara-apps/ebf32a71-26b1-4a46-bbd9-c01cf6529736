'use client';

import { useState } from 'react';
import { AppShell, AppShellHeader, AppShellMain } from '@/components/AppShell';
import { WalletConnectButton } from '@/components/WalletConnectButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useWallet } from '@/hooks/useWallet';
import { Shield, FileText, Database, Zap, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { isConnected } = useWallet();
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const features = [
    {
      id: 'kyr',
      title: 'Know Your Rights',
      description: 'Access state-specific legal rights information for common scenarios',
      icon: Shield,
      href: '/kyr',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      id: 'contracts',
      title: 'Smart Contracts',
      description: 'Generate and sign legally binding smart contracts instantly',
      icon: FileText,
      href: '/contracts',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      id: 'vault',
      title: 'Legal Vault',
      description: 'Secure storage for your legal documents and contract history',
      icon: Database,
      href: '/vault',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      id: 'emergency',
      title: 'Emergency Actions',
      description: 'Quick one-tap legal protection for urgent situations',
      icon: Zap,
      href: '/emergency',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
  ];

  if (!isConnected) {
    return (
      <AppShell>
        <AppShellHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">RightChain</h1>
            </div>
          </div>
        </AppShellHeader>
        <AppShellMain>
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="w-full max-w-md space-y-8">
              <div className="text-center">
                <Shield className="mx-auto h-16 w-16 text-primary" />
                <h1 className="mt-4 text-3xl font-bold">Welcome to RightChain</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                  Your pocket legal shield, powered by smart contracts
                </p>
              </div>

              <div className="space-y-4">
                <WalletConnectButton />
                <p className="text-center text-sm text-muted-foreground">
                  Connect your wallet to access legal protection features
                </p>
              </div>
            </div>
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
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">RightChain</h1>
          </div>
          <WalletConnectButton variant="compact" />
        </div>
      </AppShellHeader>

      <AppShellMain>
        <div className="space-y-8">
          {/* Hero Section */}
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight">
              Your Legal Protection Starts Here
            </h2>
            <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
              Access state-specific legal rights, generate smart contracts, and protect your interests
              with blockchain-powered legal tools.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.id}
                  className="group cursor-pointer transition-all hover:shadow-lg"
                  onClick={() => setSelectedFeature(feature.id)}
                >
                  <CardHeader>
                    <div className={`inline-flex rounded-lg p-3 ${feature.bgColor}`}>
                      <Icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={feature.href}>
                      <Button variant="ghost" className="w-full justify-between group-hover:bg-accent">
                        Access Feature
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Quick Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Shield className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-2xl font-bold">50+</p>
                    <p className="text-sm text-muted-foreground">Legal Rights Covered</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <FileText className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-2xl font-bold">10+</p>
                    <p className="text-sm text-muted-foreground">Contract Templates</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Database className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-2xl font-bold">100%</p>
                    <p className="text-sm text-muted-foreground">Secure Storage</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Protect Your Rights?</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Start with our Know Your Rights feature to understand your legal standing,
                or jump straight into creating your first smart contract.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/kyr">
                  <Button size="lg" className="min-w-[160px]">
                    <Shield className="mr-2 h-5 w-5" />
                    Know Your Rights
                  </Button>
                </Link>
                <Link href="/contracts">
                  <Button size="lg" variant="outline" className="min-w-[160px]">
                    <FileText className="mr-2 h-5 w-5" />
                    Create Contract
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShellMain>
    </AppShell>
  );
}

