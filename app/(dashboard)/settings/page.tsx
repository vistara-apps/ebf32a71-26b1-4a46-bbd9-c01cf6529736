'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useWallet } from '@/hooks/useWallet'
import {
  Settings,
  User,
  Bell,
  Shield,
  CreditCard,
  Download,
  Upload,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const { walletInfo } = useWallet()
  const [showPrivateKey, setShowPrivateKey] = useState(false)

  const settingsSections = [
    {
      title: 'Profile Settings',
      description: 'Manage your account and personal information',
      icon: User,
      items: [
        { label: 'Wallet Address', value: walletInfo.address || 'Not connected', type: 'text' },
        { label: 'Subscription Tier', value: 'Free', type: 'text' },
        { label: 'State of Residence', value: 'California', type: 'select' },
      ],
    },
    {
      title: 'Privacy & Security',
      description: 'Control your data and security settings',
      icon: Shield,
      items: [
        { label: 'End-to-End Encryption', value: 'Enabled', type: 'toggle' },
        { label: 'Two-Factor Authentication', value: 'Disabled', type: 'toggle' },
        { label: 'Auto-lock Vault', value: '5 minutes', type: 'select' },
      ],
    },
    {
      title: 'Notifications',
      description: 'Configure how you receive updates',
      icon: Bell,
      items: [
        { label: 'Contract Updates', value: 'Email & Push', type: 'select' },
        { label: 'Legal Rights Updates', value: 'Email only', type: 'select' },
        { label: 'Security Alerts', value: 'Push & SMS', type: 'select' },
      ],
    },
    {
      title: 'Subscription',
      description: 'Manage your subscription and billing',
      icon: CreditCard,
      items: [
        { label: 'Current Plan', value: 'Free Tier', type: 'text' },
        { label: 'Contracts Used', value: '8/10', type: 'text' },
        { label: 'Storage Used', value: '2.4 GB / 5 GB', type: 'text' },
      ],
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, privacy, and application preferences.
        </p>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {settingsSections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <section.icon className="h-5 w-5" />
                {section.title}
              </CardTitle>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {section.items.map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2">
                  <span className="text-sm font-medium">{item.label}</span>
                  <div className="flex items-center gap-2">
                    {item.type === 'toggle' ? (
                      <Button variant="outline" size="sm">
                        {item.value === 'Enabled' ? 'Disable' : 'Enable'}
                      </Button>
                    ) : item.type === 'select' ? (
                      <select className="text-sm border rounded px-2 py-1">
                        <option>{item.value}</option>
                      </select>
                    ) : (
                      <span className="text-sm text-muted-foreground">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>
            Export, import, or delete your legal data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Data
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Import Data
            </Button>
            <Button variant="destructive" className="flex items-center gap-2">
              <Trash2 className="h-4 w-4" />
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible actions that will permanently affect your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg">
            <div>
              <h4 className="font-semibold text-red-900">Reset All Data</h4>
              <p className="text-sm text-red-700">
                Permanently delete all contracts, snapshots, and vault items
              </p>
            </div>
            <Button variant="destructive" size="sm">
              Reset Data
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg">
            <div>
              <h4 className="font-semibold text-red-900">Delete Account</h4>
              <p className="text-sm text-red-700">
                Permanently delete your account and all associated data
              </p>
            </div>
            <Button variant="destructive" size="sm">
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

