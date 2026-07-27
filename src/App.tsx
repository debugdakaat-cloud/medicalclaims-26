import React, { useState } from 'react';
import { Navbar } from './frontend/components/Navbar';
import { LandingPage } from './frontend/pages/LandingPage';
import { PatientDashboard } from './frontend/pages/PatientDashboard';
import { InsuranceDashboard } from './frontend/pages/InsuranceDashboard';
import { AnalyticsPage } from './frontend/pages/AnalyticsPage';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [userRole, setUserRole] = useState<'Patient' | 'InsuranceProvider'>('Patient');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={setUserRole}
      />

      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onGetStarted={() => {
              setUserRole('Patient');
              setActiveTab('patient');
            }}
            onExploreProvider={() => {
              setUserRole('InsuranceProvider');
              setActiveTab('provider');
            }}
          />
        )}

        {activeTab === 'patient' && <PatientDashboard />}

        {activeTab === 'provider' && <InsuranceDashboard />}

        {activeTab === 'analytics' && <AnalyticsPage />}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© 2026 AegisCare ZK — Midnight Blockchain Confidential Claims Platform</p>
          <div className="flex space-x-4 text-slate-400">
            <span>Compact 0.23.0</span>
            <span>•</span>
            <span>Zero-Knowledge Proofs</span>
            <span>•</span>
            <span>HIPAA Compliant Privacy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
