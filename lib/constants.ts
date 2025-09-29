import { KYRData, ContractTemplate, EmergencyAction, LegalScenario, LegalRight } from './types';

// Supported states for legal rights
export const SUPPORTED_STATES = [
  { code: 'CA', name: 'California' },
  { code: 'NY', name: 'New York' },
  { code: 'TX', name: 'Texas' },
  { code: 'FL', name: 'Florida' },
];

// Know Your Rights data
export const KYR_DATA: Record<string, { scenarios: Record<LegalScenario, { title: string; description: string; rights: LegalRight[] }> }> = {
  ca: {
    scenarios: {
      police_interaction: {
        title: 'Police Interaction Rights',
        description: 'Your rights when interacting with law enforcement in California',
        rights: [
          {
            id: 'ca-police-1',
            title: 'Right to Remain Silent',
            description: 'You have the right to remain silent and not answer questions from police.',
            keyPoints: [
              'You can invoke your Fifth Amendment right to remain silent',
              'Police must inform you of this right (Miranda warning)',
              'Anything you say can be used against you in court',
              'You can stop answering questions at any time'
            ],
            relevantLaws: ['5th Amendment', 'California Penal Code § 841'],
            stateSpecificNotes: 'California requires police to inform you of your right to remain silent before custodial interrogation.'
          },
          {
            id: 'ca-police-2',
            title: 'Right to an Attorney',
            description: 'You have the right to have an attorney present during questioning.',
            keyPoints: [
              'You can request an attorney at any time',
              'Questioning must stop until attorney arrives',
              'You have the right to a public defender if you cannot afford an attorney',
              'Attorney must be present for any custodial interrogation'
            ],
            relevantLaws: ['6th Amendment', 'California Penal Code § 851.5'],
            stateSpecificNotes: 'California law requires that you be informed of your right to counsel.'
          },
          {
            id: 'ca-police-3',
            title: 'Search and Seizure Rights',
            description: 'Your rights regarding searches of your person, vehicle, or property.',
            keyPoints: [
              'Police need a warrant or probable cause to search',
              'You can refuse consent to search',
              'Warrantless searches are limited to specific circumstances',
              'You can request to see the warrant'
            ],
            relevantLaws: ['4th Amendment', 'California Constitution Article I § 13'],
            stateSpecificNotes: 'California provides stronger protections than federal law in some search scenarios.'
          }
        ]
      },
      tenant_rights: {
        title: 'Tenant Rights',
        description: 'Your rights as a tenant in California rental agreements',
        rights: [
          {
            id: 'ca-tenant-1',
            title: 'Right to Habitable Housing',
            description: 'Landlords must maintain habitable rental premises.',
            keyPoints: [
              'Safe and sanitary living conditions required',
              'Working plumbing, heating, and electricity',
              'Protection from environmental hazards',
              'Right to repair and deduct or withhold rent for failures'
            ],
            relevantLaws: ['California Civil Code § 1941', 'California Health & Safety Code'],
            stateSpecificNotes: 'California tenants have strong habitability rights with specific repair procedures.'
          },
          {
            id: 'ca-tenant-2',
            title: 'Protection from Retaliation',
            description: 'Landlords cannot retaliate against tenants for exercising their rights.',
            keyPoints: [
              'Cannot evict for complaining about conditions',
              'Cannot increase rent in retaliation',
              'Cannot decrease services as punishment',
              'Protected activities include joining tenant unions'
            ],
            relevantLaws: ['California Civil Code § 1942.5'],
            stateSpecificNotes: 'California provides strong anti-retaliation protections for tenants.'
          }
        ]
      }
    }
  },
  ny: {
    scenarios: {
      police_interaction: {
        title: 'Police Interaction Rights',
        description: 'Your rights when interacting with law enforcement in New York',
        rights: [
          {
            id: 'ny-police-1',
            title: 'Right to Remain Silent',
            description: 'You have the right to remain silent and not answer questions from police.',
            keyPoints: [
              'You can invoke your Fifth Amendment right to remain silent',
              'Police must inform you of this right (Miranda warning)',
              'Anything you say can be used against you in court',
              'You can stop answering questions at any time'
            ],
            relevantLaws: ['5th Amendment', 'NY CPL § 60.45'],
            stateSpecificNotes: 'New York requires specific Miranda warnings for custodial interrogation.'
          }
        ]
      }
    }
  }
};

// Contract templates
export const CONTRACT_TEMPLATES: Record<string, ContractTemplate> = {
  consent_revocation: {
    id: 'consent_revocation',
    title: 'Consent Revocation Notice',
    description: 'Formal notice revoking consent for searches, recordings, or other permissions',
    template: `
CONSENT REVOCATION NOTICE

I, [PARTY_NAME], hereby revoke all consent previously given for [CONSENT_TYPE] activities.

This revocation is effective immediately as of [EFFECTIVE_DATE].

All previous permissions, authorizations, and consents related to [CONSENT_TYPE] are hereby withdrawn and declared null and void.

This notice serves as formal documentation of my withdrawal of consent.

Signed: ___________________________
Date: [DATE]
    `,
    requiredFields: ['partyName', 'consentType', 'effectiveDate']
  },
  evidence_preservation: {
    id: 'evidence_preservation',
    title: 'Evidence Preservation Notice',
    description: 'Notice to preserve evidence related to an incident or dispute',
    template: `
EVIDENCE PRESERVATION NOTICE

To: [RECIPIENT_NAME]

I, [PARTY_NAME], hereby provide notice that you must preserve all evidence related to [INCIDENT_DESCRIPTION].

This includes but is not limited to:
- All documents, records, and communications
- Electronic data and digital communications
- Physical evidence and materials
- Witness statements and testimonies

Failure to preserve evidence may result in spoliation sanctions.

This notice is given pursuant to applicable preservation laws and rules.

Date: [DATE]
    `,
    requiredFields: ['partyName', 'recipientName', 'incidentDescription']
  },
  temporary_restraining: {
    id: 'temporary_restraining',
    title: 'Temporary Restraining Agreement',
    description: 'Agreement establishing temporary restrictions on certain actions',
    template: `
TEMPORARY RESTRAINING AGREEMENT

This Temporary Restraining Agreement is entered into between [PARTY_A] and [PARTY_B].

PARTY_B agrees to refrain from:
1. Contacting PARTY_A directly or indirectly
2. Approaching within [DISTANCE] feet of PARTY_A
3. [ADDITIONAL_RESTRICTIONS]

This agreement is effective immediately and remains in effect until [EXPIRATION_DATE] or until modified by court order.

Violation of this agreement may result in legal consequences.

Signed by PARTY_A: ___________________________ Date: [DATE]
Signed by PARTY_B: ___________________________ Date: [DATE]
    `,
    requiredFields: ['partyA', 'partyB', 'distance', 'expirationDate']
  }
};

// Emergency actions
export const EMERGENCY_ACTIONS: EmergencyAction[] = [
  {
    id: 'revoke_consent',
    title: 'Revoke All Consent',
    description: 'Immediately revoke consent for searches, recordings, and contact',
    priority: 'high',
    template: 'consent_revocation'
  },
  {
    id: 'preserve_evidence',
    title: 'Preserve Evidence',
    description: 'Send notice to preserve all evidence related to current situation',
    priority: 'high',
    template: 'evidence_preservation'
  },
  {
    id: 'stop_contact',
    title: 'Stop All Contact',
    description: 'Establish immediate restraining order for contact',
    priority: 'medium',
    template: 'temporary_restraining'
  },
  {
    id: 'document_incident',
    title: 'Document Incident',
    description: 'Create timestamped record of current incident',
    priority: 'medium',
    template: 'evidence_preservation'
  }
];

// App configuration
export const APP_CONFIG = {
  name: 'RightChain',
  description: 'Your pocket legal shield, powered by smart contracts',
  version: '1.0.0',
  baseUrl: process.env.NEXT_PUBLIC_BASE_RPC_URL || 'https://mainnet.base.org'
};

// Subscription tiers
export const SUBSCRIPTION_TIERS = {
  free: {
    name: 'Free',
    price: 0,
    features: ['Basic KYR access', 'Limited contracts', 'Community support']
  },
  pro: {
    name: 'Pro',
    price: 5,
    features: ['Unlimited contracts', 'Advanced templates', 'Priority support', 'Custom clauses']
  },
  premium: {
    name: 'Premium',
    price: 15,
    features: ['All Pro features', 'Attorney consultation', 'Notarization services', 'Direct legal support']
  }
};

