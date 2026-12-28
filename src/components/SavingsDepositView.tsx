import React, { useState } from 'react';
import { DatabaseState } from '../types';
import { Wallet, TrendingUp, RefreshCw, Layers } from 'lucide-react';
import { exportCsv } from '../utils/exports';

interface SavingsDepositViewProps {
  db: DatabaseState;
  onRefresh: () => void;
}

export const SavingsDepositView: React.FC<SavingsDepositViewProps> = ({ db, onRefresh }) => {
  const [filterType, setFilterType] = useState('ALL');
  const [isAccruing, setIsAccruing] = useState(false);
  const [accrualResult, setAccrualResult] = useState<number | null>(null);

  const filteredAccounts = db.accounts.filter(a => {
    if (filterType === 'ALL') return true;
    return a.type === filterType;
  });

  const handleRunInterestAccrual = async () => {
    setIsAccruing(true);
    try {
      const res = await fetch('/api/engine/accrue-interest', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setAccrualResult(data.accruedTotal);
        onRefresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAccruing(false);
    }
  };

  const handleExportAccountsCsv = () => {
    const rows = db.accounts.map(a => {
      const m = db.members.find(mem => mem.id === a.memberId);
      return {
        AccountId: a.id,
        MemberId: a.memberId,
        MemberName: m ? m.name : 'Unknown',
        AccountType: a.type,
        ProductName: a.name,
        Balance: a.balance,
        InterestRate: a.interestRate ? `${(a.interestRate * 100).toFixed(2)}%` : '0%',
        Status: a.status,
        MaturityDate: a.maturityDate || 'N/A'
      };
    });
    exportCsv('cooperative-savings-accounts.csv', rows);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <Wallet className="w-5 h-5 mr-2 text-teal-600" /> Share Capital & Savings Deposit Engine
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Multi-tier share accounts (Simpanan Pokok, Wajib, Sukarela) and Term Deposit maturity engine.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportAccountsCsv}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition border border-slate-200"
          >
            Export CSV
          </button>
          <button
            onClick={handleRunInterestAccrual}
            disabled={isAccruing}
            className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-md shadow-teal-600/20 transition disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isAccruing ? 'animate-spin' : ''}`} />
            <span>{isAccruing ? 'Running Accrual...' : 'Run Daily Interest Accrual'}</span>
          </button>
        </div>
      </div>

      {accrualResult !== null && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center justify-between text-emerald-900 text-xs">
          <div className="flex items-center space-x-2 font-semibold">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>Daily Savings Interest Accrual completed successfully! Total interest credited across accounts: <strong className="text-emerald-700 font-bold">${accrualResult.toFixed(2)}</strong></span>
          </div>
          <button onClick={() => setAccrualResult(null)} className="text-emerald-700 font-bold hover:text-emerald-900">Dismiss</button>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {[
          { id: 'ALL', label: 'All Accounts' },
          { id: 'SIMPANAN_POKOK', label: 'Simpanan Pokok (Principal)' },
          { id: 'SIMPANAN_WAJIB', label: 'Simpanan Wajib (Mandatory)' },
          { id: 'SIMPANAN_SUKARELA', label: 'Simpanan Sukarela (Voluntary)' },
          { id: 'TERM_DEPOSIT', label: 'Term Deposits (Berjangka)' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              filterType === tab.id
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Accounts Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="p-4">Account ID & Member</th>
                <th className="p-4">Deposit Product</th>
                <th className="p-4">Type</th>
                <th className="p-4">Interest Rate</th>
                <th className="p-4">Maturity Date</th>
                <th className="p-4 text-right">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredAccounts.map(account => {
                const member = db.members.find(m => m.id === account.memberId);
                return (
                  <tr key={account.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{member ? member.name : 'Unknown Member'}</div>
                      <div className="text-slate-400 font-mono text-[11px]">{account.id} ({account.memberId})</div>
                    </td>
                    <td className="p-4 font-semibold text-slate-800">{account.name}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold ${
                        account.type === 'SIMPANAN_POKOK' ? 'bg-purple-100 text-purple-700' :
                        account.type === 'SIMPANAN_WAJIB' ? 'bg-teal-100 text-teal-700' :
                        account.type === 'SIMPANAN_SUKARELA' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        <Layers className="w-3 h-3 mr-1" /> {account.type}
                      </span>
                    </td>
                    <td className="p-4 font-mono font-bold text-emerald-600">
                      {account.interestRate > 0 ? `${(account.interestRate * 100).toFixed(1)}% p.a.` : '0.0% (Share)'}
                    </td>
                    <td className="p-4 font-mono text-slate-500">{account.maturityDate || 'N/A (Demand)'}</td>
                    <td className="p-4 text-right font-mono font-bold text-slate-900 text-sm">
                      ${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
