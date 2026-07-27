import type * as __compactRuntime from '@midnight-ntwrk/compact-runtime';

export enum ClaimStatus { Submitted = 0,
                          UnderReview = 1,
                          EligibilityVerified = 2,
                          DocumentsRequested = 3,
                          Approved = 4,
                          Rejected = 5,
                          PaymentProcessing = 6,
                          Paid = 7
}

export type Witnesses<PS> = {
  getPrivateClaimAmount(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, bigint];
  getPrivatePolicyActive(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, boolean];
  getPrivateCoverageLimit(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, bigint];
  getPrivateDocumentHash(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, Uint8Array];
  getConfidentialRejectionReason(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, Uint8Array];
}

export type ImpureCircuits<PS> = {
  submitClaim(context: __compactRuntime.CircuitContext<PS>, timestamp_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  verifyEligibility(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, boolean>;
  updateClaimStatus(context: __compactRuntime.CircuitContext<PS>,
                    newStatus_0: ClaimStatus,
                    timestamp_0: bigint): __compactRuntime.CircuitResults<PS, ClaimStatus>;
  approveClaim(context: __compactRuntime.CircuitContext<PS>, timestamp_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  rejectClaim(context: __compactRuntime.CircuitContext<PS>, timestamp_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  uploadPrivateDocument(context: __compactRuntime.CircuitContext<PS>,
                        timestamp_0: bigint): __compactRuntime.CircuitResults<PS, Uint8Array>;
  completePayment(context: __compactRuntime.CircuitContext<PS>,
                  timestamp_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
}

export type ProvableCircuits<PS> = {
  submitClaim(context: __compactRuntime.CircuitContext<PS>, timestamp_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  verifyEligibility(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, boolean>;
  updateClaimStatus(context: __compactRuntime.CircuitContext<PS>,
                    newStatus_0: ClaimStatus,
                    timestamp_0: bigint): __compactRuntime.CircuitResults<PS, ClaimStatus>;
  approveClaim(context: __compactRuntime.CircuitContext<PS>, timestamp_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  rejectClaim(context: __compactRuntime.CircuitContext<PS>, timestamp_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  uploadPrivateDocument(context: __compactRuntime.CircuitContext<PS>,
                        timestamp_0: bigint): __compactRuntime.CircuitResults<PS, Uint8Array>;
  completePayment(context: __compactRuntime.CircuitContext<PS>,
                  timestamp_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
}

export type PureCircuits = {
}

export type Circuits<PS> = {
  submitClaim(context: __compactRuntime.CircuitContext<PS>, timestamp_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  verifyEligibility(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, boolean>;
  updateClaimStatus(context: __compactRuntime.CircuitContext<PS>,
                    newStatus_0: ClaimStatus,
                    timestamp_0: bigint): __compactRuntime.CircuitResults<PS, ClaimStatus>;
  approveClaim(context: __compactRuntime.CircuitContext<PS>, timestamp_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  rejectClaim(context: __compactRuntime.CircuitContext<PS>, timestamp_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
  uploadPrivateDocument(context: __compactRuntime.CircuitContext<PS>,
                        timestamp_0: bigint): __compactRuntime.CircuitResults<PS, Uint8Array>;
  completePayment(context: __compactRuntime.CircuitContext<PS>,
                  timestamp_0: bigint): __compactRuntime.CircuitResults<PS, boolean>;
}

export type Ledger = {
  readonly activeClaimId: bigint;
  readonly publicProviderId: Uint8Array;
  readonly lastSubmissionTime: bigint;
  readonly currentClaimStatus: ClaimStatus;
  readonly isApproved: boolean;
  readonly isPaid: boolean;
  readonly lastEventTimestamp: bigint;
  readonly lastDisclosedEligibility: boolean;
}

export type ContractReferenceLocations = any;

export declare const contractReferenceLocations : ContractReferenceLocations;

export declare class Contract<PS = any, W extends Witnesses<PS> = Witnesses<PS>> {
  witnesses: W;
  circuits: Circuits<PS>;
  impureCircuits: ImpureCircuits<PS>;
  provableCircuits: ProvableCircuits<PS>;
  constructor(witnesses: W);
  initialState(context: __compactRuntime.ConstructorContext<PS>): __compactRuntime.ConstructorResult<PS>;
}

export declare function ledger(state: __compactRuntime.StateValue | __compactRuntime.ChargedState): Ledger;
export declare const pureCircuits: PureCircuits;
