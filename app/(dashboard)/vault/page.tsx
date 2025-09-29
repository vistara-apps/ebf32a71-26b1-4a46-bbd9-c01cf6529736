'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  Lock,
  FileText,
  Shield,
  Download,
  Share,
  Eye,
  Trash2,
  Search,
  Filter
} from 'lucide-react'

export default function VaultPage() {
  const mockItems = [
    {
      id: '1',
      type: 'contract',
      title: 'Evidence Preservation Notice - Case #12345',
      description: 'Smart contract for evidence preservation',
      createdAt: new Date('2024-01-16'),
      tags: ['evidence', 'protection'],
      encrypted: true,
    },
    {
      id: '2',
      type: 'kyr_snapshot',
      title: 'California Police Interaction Rights',
      description: 'Know Your Rights snapshot for police encounters',
      createdAt: new Date('2024-01-15'),
      tags: ['rights', 'police', 'california'],
      encrypted: false,
    },
    {
      id: '3',
      type: 'contract',
      title: 'Consent Revocation Notice',
      description: 'Formal consent revocation agreement',
      createdAt: new Date('2024-01-14'),
      tags: ['consent', 'revocation'],
      encrypted: true,
    },
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'contract':
        return <FileText className="h-5 w-5 text-blue-500" />
      case 'kyr_snapshot':
        return <Shield className="h-5 w-5 text-green-500" />
      default:
        return <Lock className="h-5 w-5 text-gray-500" />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'contract':
        return 'Smart Contract'
      case 'kyr_snapshot':
        return 'Rights Snapshot'
      default:
        return 'Document'
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Legal Vault</h1>
          <p className="text-muted-foreground">
            Secure storage for your legal documents and rights information.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>
      </div>

      {/* Storage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-100 rounded-full">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Contracts</p>
                <p className="text-2xl font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-100 rounded-full">
                <Shield className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Rights Snapshots</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-100 rounded-full">
                <Lock className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Storage Used</p>
                <p className="text-2xl font-bold">2.4 GB</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vault Items */}
      <Card>
        <CardHeader>
          <CardTitle>Your Documents</CardTitle>
          <CardDescription>
            All your legal documents and rights information, securely stored
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  {getTypeIcon(item.type)}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{item.title}</h3>
                      {item.encrypted && (
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>{getTypeLabel(item.type)}</span>
                      <span>Created {item.createdAt.toLocaleDateString()}</span>
                      <div className="flex gap-1">
                        {item.tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-muted rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security Notice */}
      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-amber-100 rounded-full">
              <Lock className="h-6 w-6 text-amber-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-amber-900">End-to-End Encryption</h3>
              <p className="text-sm text-amber-700">
                All documents in your vault are encrypted with your wallet keys.
                Only you can access your legal documents and rights information.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

