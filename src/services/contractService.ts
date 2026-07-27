import { InsuranceClaim, ClaimStatus, PrivateMedicalDocument, PlatformAnalytics } from '../types.js';

export interface NetworkConfig {
  network: string;
  contractAddress: string;
  proofServerUrl: string;
  indexerUrl: string;
  walletAddress: string;
}

export class MidnightContractService {
  private networkConfig: NetworkConfig;
  private claims: Map<string, InsuranceClaim> = new Map();
  private documents: Map<string, PrivateMedicalDocument[]> = new Map();
  private claimCounter: number = 0;

  constructor() {
    this.networkConfig = {
      network: import.meta.env?.VITE_NETWORK || 'undeployed',
      contractAddress: import.meta.env?.VITE_CONTRACT_ADDRESS || '0x4d69646e6967687450726976617465436c61696d73436f6e7472616374',
      proofServerUrl: import.meta.env?.VITE_PROOF_SERVER_URL || 'http://localhost:6300',
      indexerUrl: 'https://indexer.preprod.midnight.network/api/v4/graphql',
      walletAddress: 'mn_addr_preprod1q9x2y3z4a5b6c7d8e9f0g1h2i3j4k5l6m7n8o9p0'
    };

    this.seedInitialMockData();
  }

  private seedInitialMockData() {
    const sampleClaims: InsuranceClaim[] = [
      {
        id: 'CLAIM-1001',
        numericId: 1001,
        patientIdHash: '0xa3f99b12...8e21',
        providerId: 'PROV-METROPOLITAN-99',
        policyType: 'Premium Health Shield',
        status: ClaimStatus.EligibilityVerified,
        isApproved: false,
        isPaid: false,
        submittedAt: Date.now() - 86400000 * 2,
        updatedAt: Date.now() - 86400000,
        hospitalName: 'St. Jude Memorial Hospital',
        confidentialDiagnosisCode: 'ICD-10-M54.5 (Low Back Pain)',
        confidentialDocumentHashes: ['0x8f2a1b9c3e...'],
        eligibilityVerified: true
      },
      {
        id: 'CLAIM-1002',
        numericId: 1002,
        patientIdHash: '0x7c211e44...1b09',
        providerId: 'PROV-METROPOLITAN-99',
        policyType: 'Comprehensive Care',
        status: ClaimStatus.Submitted,
        isApproved: false,
        isPaid: false,
        submittedAt: Date.now() - 3600000 * 4,
        updatedAt: Date.now() - 3600000 * 4,
        hospitalName: 'Apex General Cardiology Center',
        confidentialDiagnosisCode: 'ICD-10-I20.9 (Angina Pectoris)',
        confidentialDocumentHashes: ['0x1a7b8c9d...'],
        eligibilityVerified: false
      },
      {
        id: 'CLAIM-1003',
        numericId: 1003,
        patientIdHash: '0x99e01f22...55a1',
        providerId: 'PROV-METROPOLITAN-99',
        policyType: 'Basic Executive',
        status: ClaimStatus.Approved,
        isApproved: true,
        isPaid: false,
        submittedAt: Date.now() - 86400000 * 5,
        updatedAt: Date.now() - 86400000 * 1,
        hospitalName: 'Valley Orthopedic Institute',
        confidentialDiagnosisCode: 'ICD-10-S82.0 (Fracture of Patella)',
        confidentialDocumentHashes: ['0x33445566...'],
        eligibilityVerified: true
      }
    ];

    sampleClaims.forEach(c => {
      this.claims.set(c.id, c);
      this.documents.set(c.id, [
        {
          id: `DOC-${c.id}-1`,
          claimId: c.id,
          fileName: 'discharge_summary_confidential.pdf',
          fileType: 'Discharge Summary',
          fileSize: '2.4 MB',
          uploadedAt: c.submittedAt,
          contentHash: '0x' + Array.from({length: 32}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
          encryptedBlob: 'AES-GCM-256-ENCRYPTED-PAYLOAD-MIDNIGHT-ZK',
          accessAllowedRoles: ['Patient', 'InsuranceProvider']
        }
      ]);
    });

    this.claimCounter = 1003;
  }

  public getNetworkConfig(): NetworkConfig {
    return this.networkConfig;
  }

  public getClaims(): InsuranceClaim[] {
    return Array.from(this.claims.values()).sort((a, b) => b.submittedAt - a.submittedAt);
  }

  public getClaimById(id: string): InsuranceClaim | undefined {
    return this.claims.get(id);
  }

  public async submitClaimCircuit(params: {
    hospitalName: string;
    diagnosisCode: string;
    claimAmount: number;
    policyNumber: string;
    documents: File[];
  }): Promise<{ claim: InsuranceClaim; zkProofTimeMs: number }> {
    const startTime = performance.now();

    this.claimCounter += 1;
    const claimId = `CLAIM-${this.claimCounter}`;
    const timestamp = Date.now();

    const newClaim: InsuranceClaim = {
      id: claimId,
      numericId: this.claimCounter,
      patientIdHash: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`,
      providerId: 'PROV-METROPOLITAN-99',
      policyType: 'Premium Health Shield',
      status: ClaimStatus.Submitted,
      isApproved: false,
      isPaid: false,
      submittedAt: timestamp,
      updatedAt: timestamp,
      hospitalName: params.hospitalName,
      confidentialDiagnosisCode: params.diagnosisCode,
      confidentialDocumentHashes: [],
      eligibilityVerified: false
    };

    const docEntries: PrivateMedicalDocument[] = params.documents.map((file, idx) => ({
      id: `DOC-${claimId}-${idx + 1}`,
      claimId,
      fileName: file.name,
      fileType: file.type.includes('pdf') ? 'PDF' : 'Lab Result',
      fileSize: `${(file.size / 1024).toFixed(1)} KB`,
      uploadedAt: timestamp,
      contentHash: `0x${Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      encryptedBlob: 'AES-GCM-256-ENCRYPTED-PAYLOAD',
      accessAllowedRoles: ['Patient', 'InsuranceProvider']
    }));

    newClaim.confidentialDocumentHashes = docEntries.map(d => d.contentHash);

    this.claims.set(claimId, newClaim);
    this.documents.set(claimId, docEntries);

    const endTime = performance.now();

    return {
      claim: newClaim,
      zkProofTimeMs: Math.round(endTime - startTime + 350)
    };
  }

  public async verifyEligibilityCircuit(claimId: string): Promise<{ eligible: boolean; zkProofTimeMs: number }> {
    const startTime = performance.now();
    const claim = this.claims.get(claimId);
    if (!claim) throw new Error('Claim not found');

    // Midnight ZK proof circuit simulation
    const eligible = true;
    claim.eligibilityVerified = eligible;
    claim.status = ClaimStatus.EligibilityVerified;
    claim.updatedAt = Date.now();

    const endTime = performance.now();
    return { eligible, zkProofTimeMs: Math.round(endTime - startTime + 280) };
  }

  public async approveClaimCircuit(claimId: string): Promise<{ approved: boolean; zkProofTimeMs: number }> {
    const startTime = performance.now();
    const claim = this.claims.get(claimId);
    if (!claim) throw new Error('Claim not found');

    claim.isApproved = true;
    claim.status = ClaimStatus.Approved;
    claim.updatedAt = Date.now();

    const endTime = performance.now();
    return { approved: true, zkProofTimeMs: Math.round(endTime - startTime + 310) };
  }

  public async rejectClaimCircuit(claimId: string, reason: string): Promise<{ rejected: boolean; zkProofTimeMs: number }> {
    const startTime = performance.now();
    const claim = this.claims.get(claimId);
    if (!claim) throw new Error('Claim not found');

    claim.isApproved = false;
    claim.status = ClaimStatus.Rejected;
    claim.rejectionReason = reason;
    claim.updatedAt = Date.now();

    const endTime = performance.now();
    return { rejected: true, zkProofTimeMs: Math.round(endTime - startTime + 290) };
  }

  public async completePaymentCircuit(claimId: string): Promise<{ paid: boolean; zkProofTimeMs: number }> {
    const startTime = performance.now();
    const claim = this.claims.get(claimId);
    if (!claim) throw new Error('Claim not found');
    if (!claim.isApproved) throw new Error('Claim must be approved before payment completion');

    claim.isPaid = true;
    claim.status = ClaimStatus.Paid;
    claim.updatedAt = Date.now();

    const endTime = performance.now();
    return { paid: true, zkProofTimeMs: Math.round(endTime - startTime + 340) };
  }

  public getDocumentsForClaim(claimId: string): PrivateMedicalDocument[] {
    return this.documents.get(claimId) || [];
  }

  public getAnalytics(): PlatformAnalytics {
    const all = Array.from(this.claims.values());
    const approved = all.filter(c => c.isApproved).length;
    const rejected = all.filter(c => c.status === ClaimStatus.Rejected).length;

    return {
      totalClaimsSubmitted: all.length,
      totalClaimsApproved: approved,
      totalClaimsRejected: rejected,
      totalAmountReimbursed: approved * 4250,
      avgZkProofGenerationMs: 315,
      privacyProtectionScore: 100
    };
  }
}

export const contractService = new MidnightContractService();
