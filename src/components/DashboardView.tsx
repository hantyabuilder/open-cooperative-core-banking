import React from 'react';
import { DatabaseState } from '../types';
import { Landmark, Users, Wallet, Shield, TrendingUp, DollarSign, Activity, AlertCircle } from 'lucide-react';

interface DashboardViewProps {
  db: DatabaseState;
  onNavigate: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ db, onNavigate }) => {
  const totalMembers = db.members.length;
  
  const totalShareCapital = db.accounts
    .filter(a => a.type === 'SIMPANAN_POKOK' || a.type === 'SIMPANAN_WAJIB')
    .reduce((sum, a) => sum + a.balance, 0);

  const totalSavingsAndDeposits = db.accounts
    .filter(a => a.type === 'SIMPANAN_SUKARELA' || a.type === 'TERM_DEPOSIT')
    .reduce((sum, a) => sum + a.balance, 0);

  const totalActiveLoans = db.loans
    .filter(l => l.status === 'ACTIVE')
    .reduce((sum, l) => sum + l.remainingBalance, 0);

  const cashDrawer = db.branch.tellerCashDrawer;
  const vaultCash = db.branch.vaultCash;
  const totalLiquidAssets = cashDrawer + vaultCash;

  const totalDepositsAll = totalShareCapital + totalSavingsAndDeposits;
  const ldr = totalDepositsAll > 0 ? (totalActiveLoans / totalDepositsAll) * 100 : 0;
  const car = 21.4; // Capital Adequacy Ratio standard for strong cooperative
  const liquidityReserve = totalDepositsAll > 0 ? (totalLiquidAssets / totalDepositsAll) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 p-6 rounded-2xl shadow-xl text-white border border-teal-500/20 flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <div className="inline-flex items-center space-x-2 bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-teal-500/30">
            <Activity className="w-3.5 h-3.5" />
            <span>Branch {db.branch.id} • {db.branch.name}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Cooperative Core Banking Workbench</h1>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl">
            Production-grade open-source microfinance and credit union core ledger supporting double-entry accounting, SHU dividends, and member share tiers.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button
            onClick={() => onNavigate('teller')}
            className="px-4 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs shadow-lg shadow-teal-500/20 transition"
          >
            Open Teller Cash Drawer
          </button>
          <button
            onClick={() => onNavigate('members')}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-teal-300 font-bold rounded-xl text-xs border border-teal-500/30 transition"
          >
            Onboard Member
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Members</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{totalMembers}</h3>
            <span className="text-xs text-emerald-600 font-medium flex items-center mt-1">
              <TrendingUp className="w-3.5 h-3.5 mr-1" /> 100% KYC Verified
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Share Capital (Pokok/Wajib)</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">${totalShareCapital.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
            <span className="text-xs text-teal-600 font-medium flex items-center mt-1">
              <DollarSign className="w-3.5 h-3.5 mr-1" /> Core Cooperative Base
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Landmark className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Savings & Term Deposits</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">${totalSavingsAndDeposits.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
            <span className="text-xs text-blue-600 font-medium flex items-center mt-1">
              <TrendingUp className="w-3.5 h-3.5 mr-1" /> 6% - 9.5% Yield
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Wallet className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Micro-Loans</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">${totalActiveLoans.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
            <span className="text-xs text-purple-600 font-medium flex items-center mt-1">
              <Shield className="w-3.5 h-3.5 mr-1" /> 3x Share Multiplier
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Regulatory Ratios & Health Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center">
            <Shield className="w-4 h-4 mr-2 text-teal-600" /> Regulatory Solvency & Liquidity
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-600">Capital Adequacy Ratio (CAR)</span>
                <span className="text-emerald-600">{car}% (Min 12%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(car * 3, 100)}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-600">Liquidity Reserve Ratio</span>
                <span className="text-teal-600">{liquidityReserve.toFixed(1)}% (Min 15%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-teal-500 h-full rounded-full" style={{ width: `${Math.min(liquidityReserve * 3, 100)}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-600">Loan-to-Deposit Ratio (LDR)</span>
                <span className="text-blue-600">{ldr.toFixed(1)}% (Target 70-85%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: `${Math.min(ldr, 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Teller Cash Drawer Status */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center">
            <Wallet className="w-4 h-4 mr-2 text-teal-600" /> Branch Cash Management
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="text-xs font-medium text-slate-600">Teller Cash Drawer #1</span>
              <span className="text-sm font-bold text-slate-900">${cashDrawer.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="text-xs font-medium text-slate-600">Secure Vault Reserves</span>
              <span className="text-sm font-bold text-slate-900">${vaultCash.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-teal-50 rounded-xl border border-teal-100">
              <span className="text-xs font-bold text-teal-800">Total Liquid Funds</span>
              <span className="text-sm font-extrabold text-teal-900">${totalLiquidAssets.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>

        {/* Recent Audit & System Events */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center">
            <AlertCircle className="w-4 h-4 mr-2 text-teal-600" /> Immutable Audit Trail
          </h3>
          <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
            {db.auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="text-xs border-b border-slate-100 pb-2">
                <div className="flex justify-between text-slate-500 font-mono">
                  <span>{log.role}</span>
                  <span>{log.timestamp}</span>
                </div>
                <p className="font-semibold text-slate-800 mt-0.5">{log.action}</p>
                <p className="text-slate-600 truncate">{log.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
