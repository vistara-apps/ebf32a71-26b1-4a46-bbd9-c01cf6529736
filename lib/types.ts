// Legal rights and scenarios
export type LegalScenario = 'police_interaction' | 'tenant_rights' | 'traffic_stop' | 'workplace_rights';

export interface LegalRight {
  id: string;
  title: string;
  description: string;
  keyPoints: string[];
  relevantLaws: string[];
  stateSpecificNotes?: string;
}

export interface KYRScenario {
  title: string;
  description: string;
  rights: LegalRight[];
}

export interface KYRData {
  scenarios: Record<LegalScenario, KYRScenario>;
}

// Contract templates and forms
export type ContractTemplateType = 'consent_revocation' | 'evidence_preservation' | 'temporary_restraining' | 'property_rights' | 'contract_termination';

export interface ContractTemplate {
  id: string;
  title: string;
  description: string;
  template: string;
  requiredFields: string[];
}

export interface ContractFormData {
  templateType: ContractTemplateType;
  parties: Array<{
    name: string;
    address?: string;
    role: string;
  }>;
  terms: Array<{
    title: string;
    content: string;
  }>;
  governingLaw: string;
  disputeResolution: string;
  consentType?: string;
  recipientName?: string;
  incidentDescription?: string;
  partyA?: string;
  partyB?: string;
  distance?: string;
  expirationDate?: string;
}

// Emergency actions
export interface EmergencyAction {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  template: ContractTemplateType;
}

// User and subscription types
export interface User {
  userId: string;
  walletAddress: string;
  subscriptionTier: 'free' | 'pro' | 'premium';
  stateOfResidence: string;
  createdAt: Date;
}

export interface SmartContract {
  contractId: string;
  userId: string;
  templateType: ContractTemplateType;
  currentState: 'draft' | 'signed' | 'deployed' | 'executed';
  contractData: ContractFormData;
  createdAt: Date;
  signedAt?: Date;
  verificationHash?: string;
  onChainTxHash?: string;
}

export interface KYRInfo {
  kyrId: string;
  userId: string;
  state: string;
  scenario: LegalScenario;
  relevantRights: string[];
  lastUpdated: Date;
}

// UI Component types
export interface ThemeConfig {
  name: string;
  colors: {
    primary: string;
    accent: string;
    bg: string;
    surface: string;
    danger: string;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
  };
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Wallet and blockchain types
export interface WalletInfo {
  address: string;
  chainId: number;
  isConnected: boolean;
}

export interface TransactionResult {
  hash: string;
  success: boolean;
  blockNumber?: number;
  gasUsed?: string;
}

