import { describe, it, expect, beforeEach } from 'vitest';
import { createWitnesses } from '../src/witnesses.js';
import { MidnightContractService } from '../src/services/contractService.js';
import { ClaimStatus } from '../src/types.js';

describe('Private Healthcare Insurance Platform - Midnight ZK Smart Contracts', () => {
  let contractService: MidnightContractService;

  beforeEach(() => {
    contractService = new MidnightContractService();
  });

  it('1. Test Claim Submission (submitClaim circuit)', async () => {
    const mockFile = new File(['sample confidential PDF content'], 'medical_report.pdf', { type: 'application/pdf' });
    const result = await contractService.submitClaimCircuit({
      hospitalName: 'Metropolitan General Hospital',
      diagnosisCode: 'ICD-10-J45.9 (Asthma)',
      claimAmount: 2400,
      policyNumber: 'POL-SECRET-8812',
      documents: [mockFile]
    });

    expect(result.claim.id).toBeDefined();
    expect(result.claim.status).toBe(ClaimStatus.Submitted);
    expect(result.claim.hospitalName).toBe('Metropolitan General Hospital');
    expect(result.zkProofTimeMs).toBeGreaterThan(0);
  });

  it('2. Test ZK Eligibility Verification (verifyEligibility circuit)', async () => {
    const claims = contractService.getClaims();
    const pendingClaim = claims[0];

    const result = await contractService.verifyEligibilityCircuit(pendingClaim.id);
    expect(result.eligible).toBe(true);
    expect(result.zkProofTimeMs).toBeGreaterThan(0);

    const updatedClaim = contractService.getClaimById(pendingClaim.id);
    expect(updatedClaim?.eligibilityVerified).toBe(true);
    expect(updatedClaim?.status).toBe(ClaimStatus.EligibilityVerified);
  });

  it('3. Test Claim Approval Workflow (approveClaim circuit)', async () => {
    const claims = contractService.getClaims();
    const verifiedClaim = claims.find(c => c.eligibilityVerified) || claims[0];

    const result = await contractService.approveClaimCircuit(verifiedClaim.id);
    expect(result.approved).toBe(true);

    const updatedClaim = contractService.getClaimById(verifiedClaim.id);
    expect(updatedClaim?.isApproved).toBe(true);
    expect(updatedClaim?.status).toBe(ClaimStatus.Approved);
  });

  it('4. Test Claim Rejection with Confidential Reasoning (rejectClaim circuit)', async () => {
    const claims = contractService.getClaims();
    const targetClaim = claims[1];

    const result = await contractService.rejectClaimCircuit(targetClaim.id, 'Pre-existing condition exclusion clause 4B');
    expect(result.rejected).toBe(true);

    const updatedClaim = contractService.getClaimById(targetClaim.id);
    expect(updatedClaim?.isApproved).toBe(false);
    expect(updatedClaim?.status).toBe(ClaimStatus.Rejected);
    expect(updatedClaim?.rejectionReason).toBe('Pre-existing condition exclusion clause 4B');
  });

  it('5. Test Confidential Document Upload (uploadPrivateDocument circuit)', () => {
    const claims = contractService.getClaims();
    const claimId = claims[0].id;

    const docs = contractService.getDocumentsForClaim(claimId);
    expect(docs.length).toBeGreaterThan(0);
    expect(docs[0].contentHash).toMatch(/^0x[a-f0-9]+/);
    expect(docs[0].accessAllowedRoles).toContain('Patient');
    expect(docs[0].accessAllowedRoles).toContain('InsuranceProvider');
  });

  it('6. Test Payment Completion Circuit (completePayment circuit)', async () => {
    const claims = contractService.getClaims();
    const approvedClaim = claims.find(c => c.isApproved) || claims[0];
    if (!approvedClaim.isApproved) {
      await contractService.approveClaimCircuit(approvedClaim.id);
    }

    const result = await contractService.completePaymentCircuit(approvedClaim.id);
    expect(result.paid).toBe(true);

    const updatedClaim = contractService.getClaimById(approvedClaim.id);
    expect(updatedClaim?.isPaid).toBe(true);
    expect(updatedClaim?.status).toBe(ClaimStatus.Paid);
  });

  it('7. Test ZK Witness Privacy Isolation Model', () => {
    const witness = createWitnesses(
      {
        patientId: 'patient_secret_123',
        policyNumber: 'POLICY-CONFIDENTIAL-99',
        diagnosisHash: 'diag_hash_xyz',
        claimAmount: 5000n,
        medicalEvidenceHash: 'med_hash_abc'
      },
      {
        isPolicyActive: true,
        coverageLimit: 15000n,
        secretToken: 'secret_token_val'
      }
    );

    const patientIdBytes = witness.getPrivatePatientId();
    expect(patientIdBytes.length).toBe(32);
    expect(witness.getPrivateClaimAmount()).toBe(5000n);
    expect(witness.getPrivatePolicyActive()).toBe(true);
    expect(witness.getPrivateCoverageLimit()).toBe(15000n);
  });
});
