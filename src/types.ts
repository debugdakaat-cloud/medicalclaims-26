// Healthcare Insurance Platform Domain Types & Data Contracts

export enum ClaimStatus {
  Submitted = 0,
  UnderReview = 1,
  EligibilityVerified = 2,
  DocumentsRequested = 3,
  Approved = 4,
  Rejected = 5,
  PaymentProcessing = 6,
  Paid = 7
}

export interface PatientPrivateWitness {
  patientId: string;
  policyNumber: string;
  diagnosisHash: string;
  claimAmount: bigint;
  medicalEvidenceHash: string;
}

export interface EligibilityPrivateWitness {
  isPolicyActive: boolean;
  coverageLimit: bigint;
  secretToken: string;
}

export interface InsuranceClaim {
  id: string;
  numericId: number;
  patientIdHash: string;
  providerId: string;
  claimAmountDisclosed?: number; // Only if patient consents
  policyType: 'Premium Health Shield' | 'Comprehensive Care' | 'Basic Executive';
  status: ClaimStatus;
  isApproved: boolean;
  isPaid: boolean;
  submittedAt: number;
  updatedAt: number;
  hospitalName: string;
  confidentialDiagnosisCode: string;
  confidentialDocumentHashes: string[];
  eligibilityVerified: boolean;
  rejectionReason?: string;
}

export interface PrivateMedicalDocument {
  id: string;
  claimId: string;
  fileName: string;
  fileType: 'PDF' | 'Lab Result' | 'Prescription' | 'Discharge Summary' | 'Hospital Invoice';
  fileSize: string;
  uploadedAt: number;
  contentHash: string;
  encryptedBlob: string;
  accessAllowedRoles: ('Patient' | 'InsuranceProvider')[];
}

export interface PlatformAnalytics {
  totalClaimsSubmitted: number;
  totalClaimsApproved: number;
  totalClaimsRejected: number;
  totalAmountReimbursed: number;
  avgZkProofGenerationMs: number;
  privacyProtectionScore: number;
}
