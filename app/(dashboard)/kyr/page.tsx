'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { LEGAL_RIGHTS_DATA, KYRScenario } from '@/lib/constants'
import { LegalRight } from '@/lib/types'
import {
  Shield,
  MapPin,
  AlertTriangle,
  Users,
  Home,
  Briefcase,
  Clock,
  Download,
  Share
} from 'lucide-react'

const states = [
  'California', 'New York', 'Texas', 'Florida', 'Illinois',
  'Pennsylvania', 'Ohio', 'Georgia', 'North Carolina', 'Michigan'
]

const scenarios: { id: KYRScenario; name: string; icon: any; description: string }[] = [
  {
    id: 'police_interaction',
    name: 'Police Interaction',
    icon: Shield,
    description: 'Rights during encounters with law enforcement'
  },
  {
    id: 'tenant_rights',
    name: 'Tenant Rights',
    icon: Home,
    description: 'Housing and rental property protections'
  },
  {
    id: 'consumer_protection',
    name: 'Consumer Protection',
    icon: Briefcase,
    description: 'Consumer rights and purchase protections'
  },
  {
    id: 'employment_rights',
    name: 'Employment Rights',
    icon: Users,
    description: 'Workplace rights and labor protections'
  },
  {
    id: 'emergency_situations',
    name: 'Emergency Situations',
    icon: AlertTriangle,
    description: 'Rights during emergencies and crises'
  },
]

export default function KYRPage() {
  const [selectedState, setSelectedState] = useState<string>('')
  const [selectedScenario, setSelectedScenario] = useState<KYRScenario | null>(null)
  const [rights, setRights] = useState<LegalRight[]>([])

  const handleStateSelect = (state: string) => {
    setSelectedState(state)
    setSelectedScenario(null)
    setRights([])
  }

  const handleScenarioSelect = (scenario: KYRScenario) => {
    setSelectedScenario(scenario)
    if (selectedState && LEGAL_RIGHTS_DATA[selectedState.toLowerCase()]?.[scenario]) {
      setRights(LEGAL_RIGHTS_DATA[selectedState.toLowerCase()][scenario])
    } else {
      setRights([])
    }
  }

  const handleSaveSnapshot = () => {
    // TODO: Implement save to vault functionality
    console.log('Saving KYR snapshot:', { selectedState, selectedScenario, rights })
  }

  const handleShareSnapshot = () => {
    // TODO: Implement share functionality
    console.log('Sharing KYR snapshot')
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Know Your Rights</h1>
        <p className="text-muted-foreground">
          Access state-specific legal rights information for common scenarios.
          Stay informed and protected with accurate, up-to-date legal knowledge.
        </p>
      </div>

      {/* State Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Select Your State
          </CardTitle>
          <CardDescription>
            Choose your state of residence to access location-specific legal rights
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {states.map((state) => (
              <Button
                key={state}
                variant={selectedState === state ? "default" : "outline"}
                onClick={() => handleStateSelect(state)}
                className="justify-start"
              >
                {state}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Scenario Selection */}
      {selectedState && (
        <Card>
          <CardHeader>
            <CardTitle>Choose a Scenario</CardTitle>
            <CardDescription>
              Select the situation you're facing to view relevant legal rights
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {scenarios.map((scenario) => (
                <Card
                  key={scenario.id}
                  variant={selectedScenario === scenario.id ? "default" : "outlined"}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleScenarioSelect(scenario.id)}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-full">
                        <scenario.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{scenario.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {scenario.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Rights Display */}
      {rights.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  {selectedScenario?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} Rights in {selectedState}
                </CardTitle>
                <CardDescription>
                  Your legal rights and protections for this scenario
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleSaveSnapshot}>
                  <Download className="h-4 w-4 mr-2" />
                  Save to Vault
                </Button>
                <Button variant="outline" size="sm" onClick={handleShareSnapshot}>
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {rights.map((right, index) => (
                <div key={right.id} className="border-l-4 border-primary pl-6 space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{right.title}</h3>
                      <p className="text-muted-foreground mt-1">{right.description}</p>

                      {right.stateSpecificNotes && (
                        <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-md">
                          <p className="text-sm text-amber-800">
                            <strong>State-specific note:</strong> {right.stateSpecificNotes}
                          </p>
                        </div>
                      )}

                      <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Shield className="h-4 w-4" />
                          {right.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          Updated {right.lastUpdated.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {selectedState && !selectedScenario && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Select a Scenario</h3>
              <p className="text-muted-foreground">
                Choose a scenario above to view your legal rights and protections in {selectedState}.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {!selectedState && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Select Your State</h3>
              <p className="text-muted-foreground">
                Choose your state of residence above to access location-specific legal rights information.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

