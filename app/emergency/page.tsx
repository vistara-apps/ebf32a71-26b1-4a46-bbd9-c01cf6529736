'use client';

import { useState } from 'react';
import { AppShell, AppShellHeader, AppShellMain } from '@/components/AppShell';
import { WalletConnectButton } from '@/components/WalletConnectButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useWallet } from '@/hooks/useWallet';
import { EMERGENCY_ACTIONS } from '@/lib/constants';
import { EmergencyAction } from '@/lib/types';
import { Zap, ArrowLeft, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';

export default function EmergencyPage() {
  const { isConnected } = useWallet();
  const [executingAction, setExecutingAction] = useState<string | null>(null);
  const [completedActions, setCompletedActions] = useState<Set<string>>(new Set());

  if (!isConnected) {
    return (
      <AppShell>
        <AppShellHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">RightChain</h1>
            </div>
          </div>
        </AppShellHeader>
        <AppShellMain>
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="w-full max-w-md space-y-8">
              <div className="text-center">
                <Zap className="mx-auto h-16 w-16 text-primary" />
                <h1 className="mt-4 text-3xl font-bold">Connect Your Wallet</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                  Connect your wallet to access emergency legal protection actions
                </p>
              </div>
              <WalletConnectButton />
            </div>
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  const handleExecuteAction = async (action: EmergencyAction) => {
    setExecutingAction(action.id);
    try {
      // Simulate action execution
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mark action as completed
      setCompletedActions(prev => new Set(prev).add(action.id));

      // In a real app, this would:
      // 1. Generate the contract based on the template
      // 2. Deploy it to the blockchain
      // 3. Store it in the vault
    } catch (error) {
      console.error('Error executing emergency action:', error);
    } finally {
      setExecutingAction(null);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-orange-200 bg-orange-50';
      case 'low': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return AlertTriangle;
      case 'medium': return Clock;
      case 'low': return CheckCircle;
      default: return CheckCircle;
    }
  };

  return (
    <AppShell>
      <AppShellHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="h-8 w-8 text-primary" />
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
            <Zap className="mx-auto h-12 w-12 text-primary" />
            <h1 className="mt-4 text-3xl font-bold">Emergency Quick Actions</h1>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
              When every second counts, these pre-configured actions instantly generate and deploy
              legally binding smart contracts for immediate protection.
            </p>
          </div>

          {/* Warning Banner */}
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-orange-800">Emergency Use Only</h3>
                  <p className="text-sm text-orange-700 mt-1">
                    These actions are designed for urgent situations. For non-emergency legal needs,
                    use the full contract generator for more comprehensive protection.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EMERGENCY_ACTIONS.map((action) => {
              const Icon = getPriorityIcon(action.priority);
              const isExecuting = executingAction === action.id;
              const isCompleted = completedActions.has(action.id);

              return (
                <Card
                  key={action.id}
                  className={`relative transition-all ${getPriorityColor(action.priority)} ${
                    isCompleted ? 'ring-2 ring-green-500' : ''
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`rounded-lg p-2 ${getPriorityColor(action.priority)}`}>
                          <Icon className="h-6 w-6 text-current" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{action.title}</CardTitle>
                          <CardDescription>{action.description}</CardDescription>
                        </div>
                      </div>
                      {isCompleted && (
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      )}
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm">
                        <span className="font-medium">Priority:</span>
                        <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                          action.priority === 'high' ? 'bg-red-100 text-red-800' :
                          action.priority === 'medium' ? 'bg-orange-100 text-orange-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {action.priority.toUpperCase()}
                        </span>
                      </div>

                      <Button
                        onClick={() => handleExecuteAction(action)}
                        loading={isExecuting}
                        disabled={isCompleted}
                        className="w-full"
                        variant={action.priority === 'high' ? 'primary' : 'outline'}
                      >
                        {isCompleted ? 'Executed' : 'Execute Now'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Action History */}
          {completedActions.size > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Recent Emergency Actions</CardTitle>
                <CardDescription>
                  Actions executed in the last 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Array.from(completedActions).map((actionId) => {
                    const action = EMERGENCY_ACTIONS.find(a => a.id === actionId);
                    if (!action) return null;

                    return (
                      <div key={actionId} className="flex items-center justify-between p-3 rounded-md bg-green-50 border border-green-200">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <div>
                            <p className="font-medium">{action.title}</p>
                            <p className="text-sm text-muted-foreground">
                              Executed {new Date().toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                        <Link href="/vault">
                          <Button variant="ghost" size="sm">
                            View in Vault
                          </Button>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Additional Resources */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Emergency Resources</CardTitle>
              <CardDescription>
                Other ways to protect your rights in urgent situations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <h4 className="font-semibold">Know Your Rights</h4>
                  <p className="text-sm text-muted-foreground">
                    Access state-specific legal rights information instantly.
                  </p>
                  <Link href="/kyr">
                    <Button variant="outline" size="sm">
                      View Rights
                    </Button>
                  </Link>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold">Custom Contracts</h4>
                  <p className="text-sm text-muted-foreground">
                    Create detailed smart contracts for specific situations.
                  </p>
                  <Link href="/contracts">
                    <Button variant="outline" size="sm">
                      Create Contract
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Legal Disclaimer */}
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-800">Legal Disclaimer</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Emergency actions generate legally binding smart contracts. While these templates
                    are designed to protect your rights, they are not a substitute for professional legal advice.
                    Consult with a qualified attorney for your specific situation.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShellMain>
    </AppShell>
  );
}

