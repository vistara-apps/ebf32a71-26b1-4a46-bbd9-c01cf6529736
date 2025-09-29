'use client';

import { useState } from 'react';
import { AppShell, AppShellHeader, AppShellMain } from '@/components/AppShell';
import { WalletConnectButton } from '@/components/WalletConnectButton';
import { LegalTemplateSelector } from '@/components/ui/LegalTemplateSelector';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useWallet } from '@/hooks/useWallet';
import { ContractTemplateType, ContractFormData } from '@/lib/types';
import { CONTRACT_TEMPLATES } from '@/lib/constants';
import { FileText, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function ContractsPage() {
  const { isConnected } = useWallet();
  const [selectedTemplate, setSelectedTemplate] = useState<ContractTemplateType | null>(null);
  const [contractForm, setContractForm] = useState<Partial<ContractFormData>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContract, setGeneratedContract] = useState<string | null>(null);
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedTxHash, setDeployedTxHash] = useState<string | null>(null);

  if (!isConnected) {
    return (
      <AppShell>
        <AppShellHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">RightChain</h1>
            </div>
          </div>
        </AppShellHeader>
        <AppShellMain>
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="w-full max-w-md space-y-8">
              <div className="text-center">
                <FileText className="mx-auto h-16 w-16 text-primary" />
                <h1 className="mt-4 text-3xl font-bold">Connect Your Wallet</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                  Connect your wallet to create and sign smart contracts
                </p>
              </div>
              <WalletConnectButton />
            </div>
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  const handleTemplateSelect = (template: ContractTemplateType) => {
    setSelectedTemplate(template);
    setContractForm({
      templateType: template,
      parties: [{ name: '', address: '', role: 'Party A' }],
      terms: [],
      governingLaw: 'California',
      disputeResolution: 'Arbitration',
    });
  };

  const handleGenerateContract = async () => {
    if (!selectedTemplate || !contractForm.parties?.[0]?.name) return;

    setIsGenerating(true);
    try {
      // Simulate contract generation
      await new Promise(resolve => setTimeout(resolve, 2000));

      const template = CONTRACT_TEMPLATES[selectedTemplate];
      let contractText = template.template;

      // Replace placeholders with form data
      contractText = contractText.replace('[PARTY_NAME]', contractForm.parties[0].name);
      contractText = contractText.replace('[CONSENT_TYPE]', contractForm.consentType || 'all');
      contractText = contractText.replace('[EFFECTIVE_DATE]', new Date().toLocaleDateString());
      contractText = contractText.replace('[DATE]', new Date().toLocaleDateString());

      setGeneratedContract(contractText);
    } catch (error) {
      console.error('Error generating contract:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeployContract = async () => {
    if (!generatedContract) return;

    setIsDeploying(true);
    try {
      // Simulate contract deployment
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Mock transaction hash
      const txHash = '0x' + Math.random().toString(16).substring(2, 66);
      setDeployedTxHash(txHash);
    } catch (error) {
      console.error('Error deploying contract:', error);
    } finally {
      setIsDeploying(false);
    }
  };

  if (!selectedTemplate) {
    return (
      <AppShell>
        <AppShellHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="h-8 w-8 text-primary" />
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
              <FileText className="mx-auto h-12 w-12 text-primary" />
              <h1 className="mt-4 text-3xl font-bold">Smart Contract Generator</h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Choose a template to create legally binding smart contracts instantly
              </p>
            </div>

            <LegalTemplateSelector
              onTemplateSelect={handleTemplateSelect}
              variant="detailed"
            />
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  if (generatedContract && !deployedTxHash) {
    return (
      <AppShell>
        <AppShellHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="h-8 w-8 text-primary" />
              <Button variant="ghost" size="sm" onClick={() => setGeneratedContract(null)}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </div>
            <WalletConnectButton variant="compact" />
          </div>
        </AppShellHeader>

        <AppShellMain>
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold">Review Contract</h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Please review the generated contract before signing
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Generated Smart Contract</CardTitle>
                <CardDescription>
                  Template: {CONTRACT_TEMPLATES[selectedTemplate].title}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="max-h-96 overflow-y-auto rounded-md bg-muted p-4">
                  <pre className="whitespace-pre-wrap text-sm font-mono">
                    {generatedContract}
                  </pre>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="outline"
                onClick={() => setGeneratedContract(null)}
                className="flex-1"
              >
                Edit Contract
              </Button>
              <Button
                onClick={handleDeployContract}
                loading={isDeploying}
                className="flex-1"
              >
                Sign & Deploy Contract
              </Button>
            </div>
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  if (deployedTxHash) {
    return (
      <AppShell>
        <AppShellHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="h-8 w-8 text-primary" />
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
            <WalletConnectButton variant="compact" />
          </div>
        </AppShellHeader>

        <AppShellMain>
          <div className="flex min-h-[60vh] items-center justify-center">
            <Card className="w-full max-w-2xl">
              <CardContent className="p-8 text-center">
                <CheckCircle className="mx-auto h-16 w-16 text-green-600" />
                <h1 className="mt-4 text-3xl font-bold">Contract Deployed Successfully!</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                  Your smart contract has been signed and deployed to the Base blockchain
                </p>

                <div className="mt-8 space-y-4">
                  <div className="rounded-md bg-muted p-4">
                    <p className="text-sm font-medium">Transaction Hash</p>
                    <p className="mt-1 font-mono text-xs break-all">{deployedTxHash}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      variant="outline"
                      onClick={() => window.open(`https://basescan.org/tx/${deployedTxHash}`, '_blank')}
                      className="flex-1"
                    >
                      View on BaseScan
                    </Button>
                    <Link href="/vault">
                      <Button className="flex-1">
                        View in Vault
                      </Button>
                    </Link>
                  </div>

                  <Button
                    variant="ghost"
                    onClick={() => {
                      setSelectedTemplate(null);
                      setGeneratedContract(null);
                      setDeployedTxHash(null);
                    }}
                  >
                    Create Another Contract
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </AppShellMain>
      </AppShell>
    );
  }

  // Contract Form
  return (
    <AppShell>
      <AppShellHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-8 w-8 text-primary" />
            <Button variant="ghost" size="sm" onClick={() => setSelectedTemplate(null)}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </div>
          <WalletConnectButton variant="compact" />
        </div>
      </AppShellHeader>

      <AppShellMain>
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Create Smart Contract</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Fill in the details for your {CONTRACT_TEMPLATES[selectedTemplate].title.toLowerCase()}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Contract Details</CardTitle>
                <CardDescription>
                  Basic information for your smart contract
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Your Name</label>
                  <input
                    type="text"
                    className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="Enter your full name"
                    value={contractForm.parties?.[0]?.name || ''}
                    onChange={(e) => setContractForm(prev => ({
                      ...prev,
                      parties: [{ ...prev.parties?.[0] || {}, name: e.target.value, role: 'Party A' }]
                    }))}
                  />
                </div>

                {selectedTemplate === 'consent_revocation' && (
                  <div>
                    <label className="text-sm font-medium">Type of Consent</label>
                    <select
                      className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={contractForm.consentType || 'all'}
                      onChange={(e) => setContractForm(prev => ({ ...prev, consentType: e.target.value }))}
                    >
                      <option value="all">All Consent</option>
                      <option value="search">Search Consent</option>
                      <option value="recording">Recording Consent</option>
                      <option value="contact">Contact Consent</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium">Governing Law</label>
                  <select
                    className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={contractForm.governingLaw || 'California'}
                    onChange={(e) => setContractForm(prev => ({ ...prev, governingLaw: e.target.value }))}
                  >
                    <option value="California">California</option>
                    <option value="New York">New York</option>
                    <option value="Texas">Texas</option>
                    <option value="Florida">Florida</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Template Preview</CardTitle>
                <CardDescription>
                  Preview of your selected contract template
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md bg-muted p-4">
                  <h4 className="font-medium mb-2">{CONTRACT_TEMPLATES[selectedTemplate].title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    {CONTRACT_TEMPLATES[selectedTemplate].description}
                  </p>
                  <div className="text-xs text-muted-foreground">
                    <strong>Required fields:</strong> {CONTRACT_TEMPLATES[selectedTemplate].requiredFields.join(', ')}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleGenerateContract}
              loading={isGenerating}
              disabled={!contractForm.parties?.[0]?.name}
            >
              Generate Contract
            </Button>
          </div>
        </div>
      </AppShellMain>
    </AppShell>
  );
}

