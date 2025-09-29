'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useWallet } from '@/hooks/useWallet'
import {
  Shield,
  FileText,
  Lock,
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle,
  Users
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const { walletInfo } = useWallet()

  const quickActions = [
    {
      title: 'Know Your Rights',
      description: 'Access state-specific legal rights information',
      icon: Shield,
      href: '/kyr',
      color: 'text-blue-500',
    },
    {
      title: 'Generate Contract',
      description: 'Create a new smart contract for legal protection',
      icon: FileText,
      href: '/contracts',
      color: 'text-green-500',
    },
    {
      title: 'Legal Vault',
      description: 'Access your secure legal document storage',
      icon: Lock,
      href: '/vault',
      color: 'text-purple-500',
    },
    {
      title: 'Emergency Actions',
      description: 'Quick legal protection in urgent situations',
      icon: AlertTriangle,
      href: '/emergency',
      color: 'text-red-500',
    },
  ]

  const stats = [
    {
      title: 'Contracts Generated',
      value: '12',
      change: '+2 this month',
      icon: FileText,
      trend: 'up',
    },
    {
      title: 'Rights Accessed',
      value: '47',
      change: '+15 this week',
      icon: Shield,
      trend: 'up',
    },
    {
      title: 'Vault Items',
      value: '8',
      change: '+3 this month',
      icon: Lock,
      trend: 'up',
    },
    {
      title: 'Emergency Actions',
      value: '2',
      change: 'Last used 3 days ago',
      icon: AlertTriangle,
      trend: 'neutral',
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Welcome to RightChain</h1>
        <p className="text-muted-foreground">
          Your pocket legal shield, powered by smart contracts. Access legal rights information,
          generate binding agreements, and protect your interests with blockchain technology.
        </p>
      </div>

      {/* Connection Status */}
      {!walletInfo.isConnected && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-amber-100 rounded-full">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-amber-900">Wallet Not Connected</h3>
                <p className="text-sm text-amber-700">
                  Connect your wallet to access all RightChain features and generate smart contracts.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.change}</p>
                </div>
                <div className="p-2 bg-muted rounded-full">
                  <stat.icon className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className={`p-3 bg-muted rounded-full ${action.color}`}>
                      <action.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{action.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Your latest legal protection actions and documents
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <div className="p-2 bg-green-100 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Evidence Preservation Contract Generated</p>
                <p className="text-sm text-muted-foreground">2 hours ago</p>
              </div>
              <Button variant="outline" size="sm">
                View
              </Button>
            </div>

            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <div className="p-2 bg-blue-100 rounded-full">
                <Shield className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">California Police Interaction Rights Accessed</p>
                <p className="text-sm text-muted-foreground">1 day ago</p>
              </div>
              <Button variant="outline" size="sm">
                View
              </Button>
            </div>

            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <div className="p-2 bg-purple-100 rounded-full">
                <Lock className="h-5 w-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Document added to Legal Vault</p>
                <p className="text-sm text-muted-foreground">3 days ago</p>
              </div>
              <Button variant="outline" size="sm">
                View
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

