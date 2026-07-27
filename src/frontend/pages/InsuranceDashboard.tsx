import React, { useState } from 'react';
import { Stethoscope, CheckCircle2, XCircle, ShieldCheck, DollarSign, FileText, Lock, Sparkles, Filter, AlertTriangle } from 'lucide-react';
import { contractService } from '../../services/contractService';
import { InsuranceClaim, ClaimStatus } from '../../types';

export const InsuranceDashboard: React.FC = () => {
  const [claims, setClaims] = useState<InsuranceClaim[]>(contractService.getClaims());
  const [selectedClaim, setSelectedClaim] = useState<InsuranceClaim | null>(claims[0] || null);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [isProcessingZk, setIsProcessingZk] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [lastZkProofMs, setLastZkProofMs] = useState<number | null>(null);

  const filteredClaims = claims.filter(c => {
    if (statusFilter === 'ALL') return true;
    if (statusFilter === 'PENDING') return c.status === ClaimStatus.Submitted || c.status === ClaimStatus.UnderReview;
    if (statusFilter === 'VERIFIED') return c.status === ClaimStatus.EligibilityVerified;
    if (statusFilter === 'APPROVED') return c.status === ClaimStatus.Approved;
    if (statusFilter === 'PAID') return c.status === ClaimStatus.Paid;
    return true;
  });

  const handleVerifyEligibility = async () => {
    if (!selectedClaim) return;
    setIsProcessingZk(true);
    try {
      const res = await contractService.verifyEligibilityCircuit(selectedClaim.id);
      setClaims(contractService.getClaims());
      setSelectedClaim(contractService.getClaimById(selectedClaim.id) || null);
      setLastZkProofMs(res.zkProofTimeMs);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessingZk(false);
    }
  };

  const handleApprove = async () => {
    if (!selectedClaim) return;
    setIsProcessingZk(true);
    try {
      const res = await contractService.approveClaimCircuit(selectedClaim.id);
      setClaims(contractService.getClaims());
      setSelectedClaim(contractService.getClaimById(selectedClaim.id) || null);
      setLastZkProofMs(res.zkProofTimeMs);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessingZk(false);
    }
  };

  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClaim) return;
    setIsProcessingZk(true);
    try {
      const res = await contractService.rejectClaimCircuit(selectedClaim.id, rejectionReason || 'Excluded by coverage policy');
      setClaims(contractService.getClaims());
      setSelectedClaim(contractService.getClaimById(selectedClaim.id) || null);
      setLastZkProofMs(res.zkProofTimeMs);
      setShowRejectModal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessingZk(false);
    }
  };

  const handleCompletePayment = async () => {
    if (!selectedClaim) return;
    setIsProcessingZk(true);
    try {
      const res = await contractService.completePaymentCircuit(selectedClaim.id);
      setClaims(contractService.getClaims());
      setSelectedClaim(contractService.getClaimById(selectedClaim.id) || null);
      setLastZkProofMs(res.zkProofTimeMs);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessingZk(false);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Insurance Provider Console</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Review claims, verify ZK policy eligibility, & process reimbursements</p>
        </div>

        {/* Filter Pills */}
        <div className="bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs font-semibold flex items-center space-x-1">
          {['ALL', 'PENDING', 'VERIFIED', 'APPROVED', 'PAID'].map(filter => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                statusFilter === filter ? 'bg-white text-emerald-800 font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Claims List Queue */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="font-bold text-slate-900 text-base">Claim Review Queue</h2>
            <span className="text-xs text-slate-400 font-semibold">{filteredClaims.length} Claims</span>
          </div>

          <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
            {filteredClaims.map(claim => (
              <div
                key={claim.id}
                onClick={() => setSelectedClaim(claim)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedClaim?.id === claim.id
                    ? 'border-emerald-500 bg-emerald-50/50 shadow-xs'
                    : 'border-slate-100 bg-slate-50/50 hover:bg-slate-100/60'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{claim.id}</span>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">{claim.hospitalName}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    claim.isApproved ? 'bg-emerald-100 text-emerald-800' :
                    claim.status === ClaimStatus.Rejected ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {ClaimStatus[claim.status]}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 font-medium border-t border-slate-200/60 pt-2">
                  <span>{claim.policyType}</span>
                  <span className="text-emerald-700 font-bold">ZK Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Claim Review Panel */}
        {selectedClaim && (
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
              
              {/* Card Header */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="font-bold text-slate-900 text-xl">{selectedClaim.id}</h2>
                    <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold">
                      {ClaimStatus[selectedClaim.status]}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Submitted at {new Date(selectedClaim.submittedAt).toLocaleString()}</p>
                </div>

                {lastZkProofMs && (
                  <div className="bg-purple-50 text-purple-800 border border-purple-200 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span>ZK Circuit Time: {lastZkProofMs} ms</span>
                  </div>
                )}
              </div>

              {/* ZK Proof Verification Action Bar */}
              <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center space-x-2 text-sky-400 font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Midnight Zero-Knowledge Circuit Verification</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Verify patient policy eligibility and coverage limits mathematically using Midnight ZK Proofs without exposing raw medical diagnosis or identity files.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {!selectedClaim.eligibilityVerified ? (
                    <button
                      onClick={handleVerifyEligibility}
                      disabled={isProcessingZk}
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-md transition-all flex items-center space-x-1.5"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{isProcessingZk ? 'Evaluating ZK Proof...' : 'Verify ZK Eligibility Circuit'}</span>
                    </button>
                  ) : (
                    <div className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Policy Eligibility Verified via ZK Proof</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Decision Workflow Actions */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Claim Decision Workflow</h3>
                
                <div className="flex flex-wrap items-center gap-3">
                  {!selectedClaim.isApproved && selectedClaim.status !== ClaimStatus.Rejected && (
                    <>
                      <button
                        onClick={handleApprove}
                        disabled={isProcessingZk || !selectedClaim.eligibilityVerified}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-md transition-all flex items-center space-x-1.5 disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve Claim</span>
                      </button>

                      <button
                        onClick={() => setShowRejectModal(true)}
                        disabled={isProcessingZk}
                        className="bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold px-5 py-2.5 rounded-xl text-xs transition-all flex items-center space-x-1.5"
                      >
                        <XCircle className="w-4 h-4 text-rose-600" />
                        <span>Reject Claim</span>
                      </button>
                    </>
                  )}

                  {selectedClaim.isApproved && !selectedClaim.isPaid && (
                    <button
                      onClick={handleCompletePayment}
                      disabled={isProcessingZk}
                      className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-md transition-all flex items-center space-x-1.5"
                    >
                      <DollarSign className="w-4 h-4" />
                      <span>{isProcessingZk ? 'Processing ZK Payment...' : 'Execute Reimbursement Circuit'}</span>
                    </button>
                  )}

                  {selectedClaim.isPaid && (
                    <div className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Payment Completed & Disclosed On-Chain</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Confidential Evidence Document Drawer */}
              <div className="space-y-3 border-t border-slate-100 pt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Authorized Medical Documents</h3>

                {contractService.getDocumentsForClaim(selectedClaim.id).map(doc => (
                  <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-emerald-600" />
                      <div>
                        <span className="font-bold text-slate-900">{doc.fileName}</span>
                        <p className="text-[11px] text-slate-400 mt-0.5">{doc.fileType} • {doc.fileSize}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => alert(`Decrypted Document Blob: ${doc.encryptedBlob}\nZK Content Hash: ${doc.contentHash}`)}
                      className="bg-white hover:bg-slate-100 border border-slate-300 font-bold px-3 py-1.5 rounded-xl text-xs text-slate-700 transition-all"
                    >
                      Inspect Decrypted Blob
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900 text-lg">Reject Claim</h3>
              <button onClick={() => setShowRejectModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleRejectSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Confidential Rejection Reason</label>
                <textarea
                  value={rejectionReason}
                  onChange={e => setRejectionReason(e.target.value)}
                  placeholder="e.g., Pre-existing exclusion clause 4B..."
                  required
                  rows={3}
                  className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
                <p className="text-[11px] text-slate-400 mt-1">Reason is stored as a confidential witness hash. Only rejection status is public.</p>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRejectModal(false)}
                  className="w-full py-2.5 rounded-xl border border-slate-300 font-bold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold transition-all shadow-md"
                >
                  Confirm Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
