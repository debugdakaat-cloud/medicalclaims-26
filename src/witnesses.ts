import { PatientPrivateWitness, EligibilityPrivateWitness } from './types.js';

export interface ContractWitnesses {
  getPrivatePatientId: () => Uint8Array;
  getPrivatePolicyNumber: () => Uint8Array;
  getPrivateDiagnosisHash: () => Uint8Array;
  getPrivateClaimAmount: () => bigint;
  getPrivateMedicalEvidenceHash: () => Uint8Array;
  getPrivatePolicyActive: () => boolean;
  getPrivateCoverageLimit: () => bigint;
  getPrivateSecretToken: () => Uint8Array;
  getPrivateDocumentHash: () => Uint8Array;
  getConfidentialRejectionReason: () => Uint8Array;
}

export function createWitnesses(
  patientData: PatientPrivateWitness,
  eligibilityData: EligibilityPrivateWitness,
  documentHash: string = 'doc_hash_sample_32_bytes_len_123',
  rejectionReason: string = ''
): ContractWitnesses {
  const encoder = new TextEncoder();

  const toBytes32 = (str: string): Uint8Array => {
    const bytes = new Uint8Array(32);
    const encoded = encoder.encode(str);
    bytes.set(encoded.subarray(0, 32));
    return bytes;
  };

  return {
    getPrivatePatientId: () => toBytes32(patientData.patientId),
    getPrivatePolicyNumber: () => toBytes32(patientData.policyNumber),
    getPrivateDiagnosisHash: () => toBytes32(patientData.diagnosisHash),
    getPrivateClaimAmount: () => patientData.claimAmount,
    getPrivateMedicalEvidenceHash: () => toBytes32(patientData.medicalEvidenceHash),

    getPrivatePolicyActive: () => eligibilityData.isPolicyActive,
    getPrivateCoverageLimit: () => eligibilityData.coverageLimit,
    getPrivateSecretToken: () => toBytes32(eligibilityData.secretToken),

    getPrivateDocumentHash: () => toBytes32(documentHash),
    getConfidentialRejectionReason: () => toBytes32(rejectionReason)
  };
}
