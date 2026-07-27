import React, { useState } from 'react';
import { Plus, ShieldCheck, FileText, Upload, Clock, CheckCircle2, AlertCircle, Lock, ArrowUpRight, FileUp, Sparkles } from 'lucide-react';
import { contractService } from '../../services/contractService';
import { InsuranceClaim, ClaimStatus, PrivateMedicalDocument } from '../../types';

export const PatientDashboard: React.FC = () => {
  const [claims, setClaims] = useState<InsuranceClaim[]>(contractService.getClaims());
  const [selectedClaim, setSelectedClaim] = useState<InsuranceClaim | null>(claims[0] || null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastZkTime, setLastZkTime] = useState<number | null>(null);

  // Form State
  const [hospitalName, setHospitalName] = useState('St. Jude Memorial Hospital');
  const [diagnosisCode, setDiagnosisCode] = useState('ICD-10-M54.5 (Low Back Pain)');
  const [claimAmount, setClaimAmount] = useState('2400');
  const [policyNumber, setPolicyNumber] = useState('POL-PREMIUM-9912');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachedFiles(Array.from(e.target.files));
    }
  };

  const handleSubmitClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await contractService.submitClaimCircuit({
        hospitalName,
        diagnosisCode,
        claimAmount: parseFloat(claimAmount) || 1000,
        policyNumber,
        documents: attachedFiles.length > 0 ? attachedFiles : [new File(['sample pdf'], 'medical_report.pdf', { type: 'application/pdf' })]
      });

      setClaims(contractService.getClaims());
      setSelectedClaim(res.claim);
      setLastZkTime(res.zkProofTimeMs);
      setShowSubmitModal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status: ClaimStatus) => {
    switch (status) {
      case ClaimStatus.Submitted:
        return <span className="bg-sky-100 text-sky-800 px-2.5 py-1 rounded-full text-xs font-bold">Submitted</span>;
      case ClaimStatus.EligibilityVerified:
        return <span className="bg-purple-100 text-purple-800 px-2.5 py-1 rounded-full text-xs font-bold">Eligibility Verified</span>;
      case ClaimStatus.Approved:
        return <span className="bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-xs font-bold">Approved</span>;
      case ClaimStatus.Rejected:
        return <span className="bg-rose-100 text-rose-800 px-2.5 py-1 rounded-full text-xs font-bold">Rejected</span>;
      case ClaimStatus.Paid:
        return <span className="bg-emerald-600 text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-xs">Paid & Reimbursed</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full text-xs font-bold">Under Review</span>;
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header & Submit Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Patient Claim Portal</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Submit confidential claims & track real-time ZK proof updates</p>
        </div>

        <button
          onClick={() => setShowSubmitModal(true)}
          className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-5 py-3 rounded-2xl shadow-lg shadow-sky-600/20 flex items-center space-x-2 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-5 h-5" />
          <span>Submit Confidential Claim</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-sky-500">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Total Claims</span>
            <FileText className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{claims.length}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-emerald-500">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Approved & Reimbursed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            {claims.filter(c => c.isApproved).length}
          </p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-purple-500">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Encrypted Documents</span>
            <Lock className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">
            {claims.reduce((acc, c) => acc + c.confidentialDocumentHashes.length, 0)} Files
          </p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-indigo-500">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Avg ZK Proof Speed</span>
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{lastZkTime ? `${lastZkTime} ms` : '315 ms'}</p>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Claim History List */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="font-bold text-slate-900 text-base">My Claim Submissions</h2>
            <span className="text-xs text-slate-400 font-semibold">{claims.length} Records</span>
          </div>

          <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
            {claims.map((claim) => (
              <div
                key={claim.id}
                onClick={() => setSelectedClaim(claim)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedClaim?.id === claim.id
                    ? 'border-sky-500 bg-sky-50/60 shadow-xs'
                    : 'border-slate-100 bg-slate-50/50 hover:bg-slate-100/60'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{claim.id}</span>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">{claim.hospitalName}</p>
                  </div>
                  {getStatusBadge(claim.status)}
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 font-medium border-t border-slate-200/60 pt-2">
                  <span>{new Date(claim.submittedAt).toLocaleDateString()}</span>
                  <span className="flex items-center space-x-1 text-sky-700 font-semibold">
                    <Lock className="w-3 h-3" />
                    <span>ZK Protected</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Detailed Tracker & Confidential Vault */}
        {selectedClaim && (
          <div className="lg:col-span-2 space-y-6">
            
            {/* Real-time ZK Claim Tracker Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
              <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="font-bold text-slate-900 text-xl">{selectedClaim.id}</h2>
                    {getStatusBadge(selectedClaim.status)}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Submitted to Provider: <span className="font-mono font-semibold text-slate-800">{selectedClaim.providerId}</span></p>
                </div>
                <span className="text-xs font-mono bg-slate-100 text-slate-600 px-3 py-1 rounded-xl border border-slate-200">
                  {selectedClaim.policyType}
                </span>
              </div>

              {/* Workflow Stepper */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Claim Lifecycle Progress</h3>
                
                <div className="grid grid-cols-5 gap-2 text-center text-xs">
                  <div className={`p-3 rounded-xl border ${selectedClaim.status >= ClaimStatus.Submitted ? 'bg-sky-50 border-sky-300 text-sky-800 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    1. Submitted
                  </div>
                  <div className={`p-3 rounded-xl border ${selectedClaim.status >= ClaimStatus.EligibilityVerified ? 'bg-purple-50 border-purple-300 text-purple-800 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    2. Eligibility Verified
                  </div>
                  <div className={`p-3 rounded-xl border ${selectedClaim.status >= ClaimStatus.Approved ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    3. Approved
                  </div>
                  <div className={`p-3 rounded-xl border ${selectedClaim.status >= ClaimStatus.Paid ? 'bg-emerald-600 border-emerald-700 text-white font-bold shadow-xs' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    4. Paid
                  </div>
                  <div className={`p-3 rounded-xl border ${selectedClaim.status === ClaimStatus.Rejected ? 'bg-rose-50 border-rose-300 text-rose-800 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    Rejected
                  </div>
                </div>
              </div>

              {/* Confidential Metadata */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3">
                <div className="flex items-center space-x-2 text-sky-800 font-bold text-xs">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  <span>Confidential Record Snapshot (Private Witness State)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Hospital / Provider</span>
                    <span className="font-semibold text-slate-800">{selectedClaim.hospitalName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Diagnosis Code (Encrypted)</span>
                    <span className="font-mono font-semibold text-slate-800">{selectedClaim.confidentialDiagnosisCode}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Patient Hash</span>
                    <span className="font-mono text-slate-700">{selectedClaim.patientIdHash}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">ZK Proof Verification</span>
                    <span className="text-emerald-700 font-bold flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified On Midnight</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Attached Confidential Documents */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Attached Encrypted Documents</h3>
                
                {contractService.getDocumentsForClaim(selectedClaim.id).map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 text-xs">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-sky-600" />
                      <div>
                        <span className="font-bold text-slate-900">{doc.fileName}</span>
                        <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-0.5">
                          <span>{doc.fileType}</span>
                          <span>•</span>
                          <span>{doc.fileSize}</span>
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] bg-slate-200 text-slate-700 px-2 py-1 rounded-md">
                      HASH: {doc.contentHash.substring(0, 10)}...
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Submit Claim Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-150">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-xl bg-sky-100 text-sky-700">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Submit Confidential Claim</h3>
              </div>
              <button onClick={() => setShowSubmitModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleSubmitClaim} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Policy Number</label>
                <input
                  type="text"
                  value={policyNumber}
                  onChange={(e) => setPolicyNumber(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Hospital / Medical Center</label>
                <input
                  type="text"
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Diagnosis Code</label>
                  <select
                    value={diagnosisCode}
                    onChange={(e) => setDiagnosisCode(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  >
                    <option value="ICD-10-M54.5 (Low Back Pain)">ICD-10-M54.5 (Low Back Pain)</option>
                    <option value="ICD-10-I20.9 (Angina Pectoris)">ICD-10-I20.9 (Angina Pectoris)</option>
                    <option value="ICD-10-S82.0 (Fracture of Patella)">ICD-10-S82.0 (Fracture of Patella)</option>
                    <option value="ICD-10-J45.9 (Asthma)">ICD-10-J45.9 (Asthma)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Claim Amount (USD)</label>
                  <input
                    type="number"
                    value={claimAmount}
                    onChange={(e) => setClaimAmount(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Upload Encrypted Medical Documents</label>
                <div className="border-2 border-dashed border-slate-300 rounded-2xl p-4 text-center bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer">
                  <FileUp className="w-8 h-8 text-sky-600 mx-auto mb-2" />
                  <input type="file" multiple onChange={handleFileChange} className="hidden" id="file-upload" />
                  <label htmlFor="file-upload" className="cursor-pointer text-sky-700 font-bold text-xs block">
                    Choose files to attach
                  </label>
                  <p className="text-[11px] text-slate-400 mt-1">Files are hashed client-side before submission</p>
                  {attachedFiles.length > 0 && (
                    <div className="mt-2 text-xs font-semibold text-emerald-700">
                      {attachedFiles.length} file(s) selected
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="w-full py-3 rounded-xl border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold transition-all shadow-md shadow-sky-600/20 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? <span>Generating ZK Proof...</span> : <span>Generate ZK Proof & Submit</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
