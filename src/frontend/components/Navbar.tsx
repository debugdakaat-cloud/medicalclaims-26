import React, { useState } from 'react';
import { ShieldCheck, Wallet, ChevronDown, Activity, UserCheck, Stethoscope, FileText, BarChart3, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { contractService } from '../../services/contractService';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: 'Patient' | 'InsuranceProvider';
  setUserRole: (role: 'Patient' | 'InsuranceProvider') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, userRole, setUserRole }) => {
  const [walletConnected, setWalletConnected] = useState(true);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const config = contractService.getNetworkConfig();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">AegisCare<span className="text-sky-600">.ZK</span></span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">MIDNIGHT</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Privacy-Preserving Healthcare Claims</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('landing')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'landing' ? 'bg-sky-50 text-sky-700 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('patient')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'patient' ? 'bg-sky-50 text-sky-700 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <UserCheck className="w-4 h-4 text-sky-600" />
              <span>Patient Portal</span>
            </button>
            <button
              onClick={() => setActiveTab('provider')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'provider' ? 'bg-sky-50 text-sky-700 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Stethoscope className="w-4 h-4 text-emerald-600" />
              <span>Provider Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'analytics' ? 'bg-sky-50 text-sky-700 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <BarChart3 className="w-4 h-4 text-purple-600" />
              <span>Analytics & Audit</span>
            </button>
          </nav>

          {/* Controls: Role Switcher & Wallet Connection */}
          <div className="flex items-center space-x-3">
            
            {/* Role Switcher */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200 text-xs font-semibold">
              <button
                onClick={() => { setUserRole('Patient'); setActiveTab('patient'); }}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  userRole === 'Patient' ? 'bg-white text-sky-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Patient
              </button>
              <button
                onClick={() => { setUserRole('InsuranceProvider'); setActiveTab('provider'); }}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  userRole === 'InsuranceProvider' ? 'bg-white text-emerald-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Provider
              </button>
            </div>

            {/* Wallet Button */}
            {walletConnected ? (
              <button
                onClick={() => setShowWalletModal(true)}
                className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shadow-sm"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <Wallet className="w-3.5 h-3.5 text-slate-300" />
                <span className="font-mono">{config.walletAddress.substring(0, 14)}...</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            ) : (
              <button
                onClick={() => setWalletConnected(true)}
                className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-sky-600/20"
              >
                Connect Lace Wallet
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Wallet Details Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-xl bg-sky-100 text-sky-700">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Lace Wallet Connected</h3>
                  <p className="text-xs text-slate-500">Midnight Network Integrator</p>
                </div>
              </div>
              <button onClick={() => setShowWalletModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200/80 mb-5">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Network:</span>
                <span className="font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">{config.network.toUpperCase()}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-slate-500">Wallet Address:</span>
                <span className="font-mono font-semibold text-slate-800 break-all max-w-[240px] text-right">{config.walletAddress}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-slate-500">Contract Address:</span>
                <span className="font-mono text-slate-700 text-[11px] break-all max-w-[240px] text-right">{config.contractAddress}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Proof Server Status:</span>
                <span className="text-emerald-700 font-bold flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>ONLINE (Port 6300)</span>
                </span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => setWalletConnected(false)}
                className="w-full py-2.5 rounded-xl border border-rose-200 text-rose-700 font-semibold hover:bg-rose-50 transition-all text-xs"
              >
                Disconnect Wallet
              </button>
              <button
                onClick={() => setShowWalletModal(false)}
                className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-all text-xs"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
