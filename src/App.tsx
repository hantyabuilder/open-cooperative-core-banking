import React, { useState, useEffect } from 'react';
import { DatabaseState, Role } from './types';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { MemberRegistryView } from './components/MemberRegistryView';
import { SavingsDepositView } from './components/SavingsDepositView';
import { TellerCashView } from './components/TellerCashView';
import { MicroLoanView } from './components/MicroLoanView';
import { ShuDividendView } from './components/ShuDividendView';
import { GeneralLedgerView } from './components/GeneralLedgerView';
import { RegulatoryReportsView } from './components/RegulatoryReportsView';
import { PublicMemberPortalView } from './components/PublicMemberPortalView';
import { DocsRepositoryView } from './components/DocsRepositoryView';
import { AiCopilotModal } from './components/AiCopilotModal';

export default function App() {
  const [db, setDb] = useState<DatabaseState | null>(null);
  const [currentRole, setCurrentRole] = useState<Role>('ADMIN');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchState = async () => {
    try {
      const res = await fetch('/api/state');
      const data = await res.json();
      setDb(data);
    } catch (err) {
      console.error('Failed to fetch state', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchState();
  }, []);

  if (loading || !db) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center mx-auto animate-pulse border border-teal-500/30">
            🏛️
          </div>
          <p className="text-sm font-semibold tracking-wide text-slate-300">Initializing Open Cooperative Core Banking Engine...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans antialiased pb-12">
      <Navbar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCopilot={() => setIsCopilotOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && <DashboardView db={db} onNavigate={setActiveTab} />}
        {activeTab === 'members' && <MemberRegistryView db={db} onRefresh={fetchState} />}
        {activeTab === 'savings' && <SavingsDepositView db={db} onRefresh={fetchState} />}
        {activeTab === 'teller' && <TellerCashView db={db} onRefresh={fetchState} />}
        {activeTab === 'loans' && <MicroLoanView db={db} onRefresh={fetchState} />}
        {activeTab === 'shu' && <ShuDividendView db={db} onRefresh={fetchState} />}
        {activeTab === 'ledger' && <GeneralLedgerView db={db} />}
        {activeTab === 'reports' && <RegulatoryReportsView db={db} />}
        {activeTab === 'portal' && <PublicMemberPortalView db={db} />}
        {activeTab === 'docs' && <DocsRepositoryView />}
      </main>

      <AiCopilotModal isOpen={isCopilotOpen} onClose={() => setIsCopilotOpen(false)} />
    </div>
  );
}
