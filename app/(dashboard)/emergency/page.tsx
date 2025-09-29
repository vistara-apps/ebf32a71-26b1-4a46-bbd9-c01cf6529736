'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { EMERGENCY_ACTIONS } from '@/lib/constants'
import { EmergencyAction } from '@/lib/types'
import {
  AlertTriangle,
  X,
  Shield,
  FileText,
  Clock,
  Zap
} from 'lucide-react'
import { useState } from 'react'

export default function EmergencyPage() {
  const [selectedAction, setSelectedAction] = useState<EmergencyAction | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)

  const handleEmergencyAction = (action: EmergencyAction) => {
    if (action.requiresConfirmation) {
      setSelectedAction(action)
      setIsConfirming(true)
    } else {
      // Execute immediately
      executeEmergencyAction(action)
    }
  }

  const executeEmergencyAction = (action: EmergencyAction) => {
    // TODO: Implement actual emergency action execution
    console.log('Executing emergency action:', action.name)
    setSelectedAction(null)
    setIsConfirming(false)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-red-200 bg-red-50'
      case 'medium':
        return 'border-yellow-200 bg-yellow-50'
      case 'low':
        return 'border-blue-200 bg-blue-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case 'medium':
        return <Clock className="h-5 w-5 text-yellow-500" />
      case 'low':
        return <Shield className="h-5 w-5 text-blue-500" />
      default:
        return <Shield className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-red-600">Emergency Actions</h1>
        <p className="text-muted-foreground">
          Quick-access legal protection tools for urgent situations.
          These actions generate and sign smart contracts instantly.
        </p>
      </div>

      {/* Warning Banner */}
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-red-100 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-red-900">Emergency Use Only</h3>
              <p className="text-sm text-red-700">
                These actions are designed for time-sensitive situations. Use only when immediate legal protection is required.
                Generated contracts will be automatically signed and recorded on the blockchain.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EMERGENCY_ACTIONS.map((action) => (
          <Card
            key={action.id}
            className={`cursor-pointer hover:shadow-lg transition-all duration-200 ${getPriorityColor(action.priority)}`}
            onClick={() => handleEmergencyAction(action)}
          >
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="flex items-center gap-2">
                  {getPriorityIcon(action.priority)}
                  <div className={`p-3 bg-white rounded-full shadow-sm ${action.priority === 'high' ? 'border-red-200' : action.priority === 'medium' ? 'border-yellow-200' : 'border-blue-200'}`}>
                    <action.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{action.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {action.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Zap className="h-3 w-3" />
                  <span>Instant Generation</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Emergency Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Emergency Actions</CardTitle>
          <CardDescription>
            Your recent emergency legal protections
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <div className="p-2 bg-green-100 rounded-full">
                <Shield className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Evidence Preservation Notice Generated</p>
                <p className="text-sm text-muted-foreground">3 days ago • High Priority</p>
              </div>
              <Button variant="outline" size="sm">
                View Contract
              </Button>
            </div>

            <div className="flex items-center gap-4 p-4 border rounded-lg">
              <div className="p-2 bg-blue-100 rounded-full">
                <X className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Consent Revocation Executed</p>
                <p className="text-sm text-muted-foreground">1 week ago • Immediate</p>
              </div>
              <Button variant="outline" size="sm">
                View Contract
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Confirmation Modal */}
      {isConfirming && selectedAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                Confirm Emergency Action
              </CardTitle>
              <CardDescription>
                Are you sure you want to execute "{selectedAction.name}"?
                This will generate and sign a smart contract immediately.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">{selectedAction.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedAction.description}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  onClick={() => executeEmergencyAction(selectedAction)}
                >
                  Execute Now
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setSelectedAction(null)
                    setIsConfirming(false)
                  }}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

