'use client';

import { useState } from 'react';
import { AppShell, AppShellHeader, AppShellMain } from '@/components/AppShell';
import { WalletConnectButton } from '@/components/WalletConnectButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useWallet } from '@/hooks/useWallet';
import { KYR_DATA, SUPPORTED_STATES } from '@/lib/constants';
import { LegalScenario, LegalRight } from '@/lib/types';
import { Shield, MapPin, AlertCircle, CheckCircle, Save, Share2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function KYRPage() {
  const { isConnected } = useWallet();
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedScenario, setSelectedScenario] = useState<LegalScenario | null>(null);
  const [savedRights, setSavedRights] = useState<Set<string>>(new Set());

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
                <h1 className="mt-4 text-3xl font-bold">Connect Your Wallet</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                  Connect your wallet to access Know Your Rights features
                </p>
              </div>
              <WalletConnectButton />
            </div>
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  const handleSaveRight = (rightId: string) => {
    const newSaved = new Set(savedRights);
    if (newSaved.has(rightId)) {
      newSaved.delete(rightId);
    } else {
      newSaved.add(rightId);
    }
    setSavedRights(newSaved);
  };

  const handleShareRights = () => {
    // In a real app, this would generate a shareable link or PDF
    alert('Sharing functionality would be implemented here');
  };

  // State Selection
  if (!selectedState) {
    return (
      <AppShell>
        <AppShellHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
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
            <div className="text-center">
              <Shield className="mx-auto h-12 w-12 text-primary" />
              <h1 className="mt-4 text-3xl font-bold">Know Your Rights</h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Select your state to access location-specific legal rights information
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SUPPORTED_STATES.map((state) => (
                <Card
                  key={state.code}
                  className="cursor-pointer transition-all hover:shadow-md"
                  onClick={() => setSelectedState(state.code)}
                >
                  <CardContent className="p-6 text-center">
                    <MapPin className="mx-auto h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold">{state.name}</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Access {state.name} specific legal rights
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  // Scenario Selection
  if (!selectedScenario) {
    const stateData = KYR_DATA[selectedState.toLowerCase() as keyof typeof KYR_DATA];
    if (!stateData) {
      return (
        <AppShell>
          <AppShellHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-primary" />
                <Button variant="ghost" size="sm" onClick={() => setSelectedState('')}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
              </div>
              <WalletConnectButton variant="compact" />
            </div>
          </AppShellHeader>

          <AppShellMain>
            <div className="text-center">
              <AlertCircle className="mx-auto h-12 w-12 text-orange-600" />
              <h1 className="mt-4 text-3xl font-bold">State Not Available</h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Legal rights data for {SUPPORTED_STATES.find(s => s.code === selectedState)?.name} is not yet available.
              </p>
              <Button onClick={() => setSelectedState('')} className="mt-4">
                Choose Different State
              </Button>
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
              <Button variant="ghost" size="sm" onClick={() => setSelectedState('')}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </div>
            <WalletConnectButton variant="compact" />
          </div>
        </AppShellHeader>

        <AppShellMain>
          <div className="space-y-8">
            <div className="text-center">
              <MapPin className="mx-auto h-12 w-12 text-primary" />
              <h1 className="mt-4 text-3xl font-bold">
                {SUPPORTED_STATES.find(s => s.code === selectedState)?.name} Legal Rights
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Choose a scenario to view relevant legal rights and protections
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {Object.entries(stateData.scenarios).map(([scenarioKey, scenario]) => (
                <Card
                  key={scenarioKey}
                  className="cursor-pointer transition-all hover:shadow-lg"
                  onClick={() => setSelectedScenario(scenarioKey as LegalScenario)}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="h-5 w-5 text-primary" />
                      <span>{scenario.title}</span>
                    </CardTitle>
                    <CardDescription>{scenario.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground">
                      {scenario.rights.length} rights available
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  // Rights Display
  const stateData = KYR_DATA[selectedState.toLowerCase() as keyof typeof KYR_DATA];
  const scenarioData = stateData.scenarios[selectedScenario];

  return (
    <AppShell>
      <AppShellHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-primary" />
            <Button variant="ghost" size="sm" onClick={() => setSelectedScenario(null)}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={handleShareRights}>
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <WalletConnectButton variant="compact" />
          </div>
        </div>
      </AppShellHeader>

      <AppShellMain>
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold">{scenarioData.title}</h1>
            <p className="mt-2 text-lg text-muted-foreground">{scenarioData.description}</p>
            <div className="mt-4 flex items-center space-x-4 text-sm text-muted-foreground">
              <span>State: {SUPPORTED_STATES.find(s => s.code === selectedState)?.name}</span>
              <span>•</span>
              <span>{scenarioData.rights.length} rights available</span>
            </div>
          </div>

          <div className="space-y-6">
            {scenarioData.rights.map((right: LegalRight) => (
              <Card key={right.id} className="relative">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl">{right.title}</CardTitle>
                      <CardDescription className="mt-2">{right.description}</CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSaveRight(right.id)}
                      className="ml-4"
                    >
                      {savedRights.has(right.id) ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <Save className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Key Points:</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {right.keyPoints.map((point, index) => (
                        <li key={index} className="text-muted-foreground">{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Relevant Laws:</h4>
                    <div className="flex flex-wrap gap-2">
                      {right.relevantLaws.map((law, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                        >
                          {law}
                        </span>
                      ))}
                    </div>
                  </div>

                  {right.stateSpecificNotes && (
                    <div className="rounded-md bg-blue-50 p-4">
                      <div className="flex">
                        <AlertCircle className="h-5 w-5 text-blue-600" />
                        <div className="ml-3">
                          <h4 className="text-sm font-medium text-blue-800">State-Specific Notes</h4>
                          <p className="mt-1 text-sm text-blue-700">{right.stateSpecificNotes}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {savedRights.size > 0 && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-green-800">
                    {savedRights.size} right{savedRights.size !== 1 ? 's' : ''} saved to your vault
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </AppShellMain>
    </AppShell>
  );
}

