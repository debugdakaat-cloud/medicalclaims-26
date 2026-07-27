import React from 'react';
import { ShieldCheck, Eye, EyeOff, Lock, Cpu, FileCheck2, ArrowRight, Zap, CheckCircle2, Server, Key, HeartPulse } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onExploreProvider: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onExploreProvider }) => {
  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Banner */}
      <section className="relative overflow-hidden pt-12 pb-16 bg-gradient-to-b from-sky-50/80 via-white to-slate-50 border-b border-slate-200/60 rounded-b-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 bg-sky-100/80 border border-sky-200/80 text-sky-800 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-xs">
              <Zap className="w-4 h-4 text-sky-600 animate-pulse" />
              <span>POWERED BY MIDNIGHT BLOCKCHAIN & COMPACT ZK-PROOFS</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Confidential Healthcare Claims Without Disclosing Medical Data
            </h1>
            
            <p className="text-lg text-slate-600 font-normal leading-relaxed">
              Patients submit insurance claims securely while insurance providers verify policy eligibility, review confidential supporting evidence, and reimburse claims using <span className="font-semibold text-slate-900">Zero-Knowledge Proofs</span> without exposing sensitive diagnosis or patient records on-chain.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={onGetStarted}
                className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-sky-600/25 flex items-center space-x-2 transition-all hover:scale-[1.02]"
              >
                <span>Submit Confidential Claim</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreProvider}
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold px-6 py-3.5 rounded-2xl shadow-xs flex items-center space-x-2 transition-all"
              >
                <StethoscopeIcon className="w-4 h-4 text-emerald-600" />
                <span>Provider Portal</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive ZK Execution Architecture Flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Midnight Confidential Execution Model</h2>
          <p className="text-sm text-slate-500 mt-2">How private witness data translates to zero-knowledge ledger state</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-sky-500 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">1</div>
            <h3 className="font-bold text-slate-900 text-base">Private Witness</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Patient identity, policy number, medical diagnosis, and claim amount remain client-side in the local private witness state.
            </p>
            <div className="pt-2 flex items-center space-x-1.5 text-[11px] text-sky-700 font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>100% Client-Encrypted</span>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">2</div>
            <h3 className="font-bold text-slate-900 text-base">Compact Circuits</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Compact smart contract circuits (`submitClaim`, `verifyEligibility`) evaluate rules without reading raw private data.
            </p>
            <div className="pt-2 flex items-center space-x-1.5 text-[11px] text-purple-700 font-semibold">
              <Cpu className="w-3.5 h-3.5" />
              <span>Compact 0.23.0 Circuit Engine</span>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-indigo-500 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">3</div>
            <h3 className="font-bold text-slate-900 text-base">ZK Proof Generation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Midnight Proof Server generates succinct ZK proof verifying claim validity and policy eligibility mathematically.
            </p>
            <div className="pt-2 flex items-center space-x-1.5 text-[11px] text-indigo-700 font-semibold">
              <Server className="w-3.5 h-3.5" />
              <span>Proof Server Port 6300</span>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-emerald-500 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">4</div>
            <h3 className="font-bold text-slate-900 text-base">Selective Disclosure</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Only the minimal required state (`disclose()`) like claim status and approval timestamp is recorded on the public ledger.
            </p>
            <div className="pt-2 flex items-center space-x-1.5 text-[11px] text-emerald-700 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Public State Verification</span>
            </div>
          </div>
        </div>
      </section>

      {/* Observers' Visibility Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900">Privacy Model & Disclosure Matrix</h2>
            <p className="text-xs text-slate-500 mt-1">Strict boundary between public blockchain state and confidential medical records</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* CAN Learn */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center space-x-2 text-sky-700 font-bold text-base">
                <Eye className="w-5 h-5" />
                <h3>What Public Observers CAN Learn</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-900">Claim Existence & ID:</strong> Sequential numeric identifier (e.g., Claim #1001).</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-900">Insurance Provider ID:</strong> Provider public key hash processing the claim.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-900">Workflow State & Timestamps:</strong> Stage transitions (Submitted, Approved, Paid).</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-900">ZK Proof Verifiability:</strong> Proof that policy rules were satisfied.</span>
                </li>
              </ul>
            </div>

            {/* CANNOT Learn */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
              <div className="flex items-center space-x-2 text-rose-400 font-bold text-base">
                <EyeOff className="w-5 h-5" />
                <h3>What Observers CANNOT Learn</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start space-x-2">
                  <span className="text-rose-400 font-bold font-mono">✕</span>
                  <span><strong className="text-white">Patient Identity & SSN:</strong> Never exposed on ledger or in contract state.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-400 font-bold font-mono">✕</span>
                  <span><strong className="text-white">Medical Diagnosis & Reports:</strong> ICD-10 codes, prescriptions, and lab tests remain encrypted.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-400 font-bold font-mono">✕</span>
                  <span><strong className="text-white">Claim Amount & Financials:</strong> Exact monetary values are hidden behind ZK range predicates.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-400 font-bold font-mono">✕</span>
                  <span><strong className="text-white">Policy Number & Coverage Terms:</strong> Kept in private witness storage.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product Proposal */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-sky-900 via-slate-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="space-y-2">
            <span className="text-xs font-bold tracking-wider text-sky-400 uppercase">Product Proposal & Midnight Architecture</span>
            <h2 className="text-3xl font-extrabold">Why Midnight Outperforms Traditional Blockchains for Healthcare</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300">
            <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-2">
              <h3 className="font-bold text-white text-sm">Regulatory HIPAA Compliance</h3>
              <p className="leading-relaxed">
                Public blockchains like Ethereum expose patient addresses and payload hashes permanently. Midnight enforces zero-knowledge privacy at the smart contract language level using Compact, guaranteeing HIPAA and GDPR compliance out of the box.
              </p>
            </div>

            <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-2">
              <h3 className="font-bold text-white text-sm">Automated ZK Eligibility</h3>
              <p className="leading-relaxed">
                Insurance providers can execute policy verification logic (`verifyEligibility`) automatically without ever having to view full patient medical histories.
              </p>
            </div>

            <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-2">
              <h3 className="font-bold text-white text-sm">Selective Disclosure</h3>
              <p className="leading-relaxed">
                Patients retain absolute sovereignty over their health documents. Only authorized insurance reviewers holding valid decryption permissions can inspect attached evidence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const StethoscopeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-3.587-2.913-6.5-6.5-6.5S6.5 8.413 6.5 12v3.5a2.5 2.5 0 005 0V12" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.5a4.5 4.5 0 009 0v-2.5" />
  </svg>
);
