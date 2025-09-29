'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CONTRACT_TEMPLATES } from '@/lib/constants'
import { ContractTemplate } from '@/lib/types'
import {
  FileText,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  Download
} from 'lucide-react'
import Link from 'next/link'

export default function ContractsPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<ContractTemplate | null>(null)

  const mockContracts = [
    {
      id: '1',
      title: 'Evidence Preservation Notice',
      template: 'evidence_preservation',
      status: 'signed',
      createdAt: new Date('2024-01-15'),
      signedAt: new Date('2024-01-16'),
    },
    {
      id: '2',
      title: 'Consent Revocation Notice',
      template: 'consent_revocation',
      status: 'pending',
      createdAt: new Date('2024-01-14'),
    },
    {
      id: '3',
      title: 'Restraining Agreement',
      template: 'restraining_agreement',
      status: 'draft',
      createdAt: new Date('2024-01-13'),
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'signed':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />
      case 'draft':
        return <AlertCircle className="h-5 w-5 text-gray-500" />
      default:
        return <FileText className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'signed':
        return 'Signed & Recorded'
      case 'pending':
        return 'Pending Signature'
      case 'draft':
        return 'Draft'
      default:
        return 'Unknown'
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Smart Contracts</h1>
          <p className="text-muted-foreground">
            Generate and manage legally binding smart contracts for your protection.
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Contract
        </Button>
      </div>

      {/* Contract Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Contract Templates</CardTitle>
          <CardDescription>
            Choose from pre-built legal contract templates for common protection needs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(CONTRACT_TEMPLATES).map(([key, template]) => (
              <Card
                key={key}
                variant="interactive"
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedTemplate(key as ContractTemplate)}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{template.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {template.description}
                      </p>
                      <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {template.estimatedDuration}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Contracts */}
      <Card>
        <CardHeader>
          <CardTitle>Your Contracts</CardTitle>
          <CardDescription>
            View and manage your generated smart contracts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockContracts.map((contract) => (
              <div key={contract.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  {getStatusIcon(contract.status)}
                  <div>
                    <h3 className="font-medium">{contract.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      Created {contract.createdAt.toLocaleDateString()}
                      {contract.signedAt && ` • Signed ${contract.signedAt.toLocaleDateString()}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {getStatusText(contract.status)}
                  </span>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                  {contract.status === 'signed' && (
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Template Details Modal would go here */}
      {selectedTemplate && (
        <Card className="fixed inset-4 z-50 m-auto max-w-2xl max-h-[80vh] overflow-y-auto">
          <CardHeader>
            <CardTitle>{CONTRACT_TEMPLATES[selectedTemplate].name}</CardTitle>
            <CardDescription>
              {CONTRACT_TEMPLATES[selectedTemplate].description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Required Information</h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                {CONTRACT_TEMPLATES[selectedTemplate].requiredFields.map((field) => (
                  <li key={field}>{field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</li>
                ))}
              </ul>
            </div>
            <div className="flex gap-2 pt-4">
              <Button className="flex-1">
                Generate Contract
              </Button>
              <Button variant="outline" onClick={() => setSelectedTemplate(null)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

