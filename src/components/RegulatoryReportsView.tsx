import React, { useState } from 'react';
import { DatabaseState } from '../types';
import { FileText, Shield, Landmark } from 'lucide-react';

interface RegulatoryReportsViewProps {
  db: DatabaseState;
}

export const RegulatoryReportsView: React.FC<RegulatoryReportsViewProps> = ({ db }) => {
  const [activeReport, setActiveReport] = useState<'BALANCE_SHEET' | 'INCOME_STATEMENT' | 'REGULATORY'>('BALANCE_SHEET');

  const totalShareCapital = db.accounts
    .filter(a => a.type === 'SIMPANAN_POKOK' || a.type === 'SIMPANAN_WAJIB')
    .reduce((sum, a) => sum + a.balance, 0);

  const totalSavings = db.accounts
    .filter(a => a.type === 'SIMPANAN_SUKARELA' || a.type === 'TERM_DEPOSIT')
    .reduce((sum, a) => sum + a.balance, 0);

  const totalLoans = db.loans
    .filter(l => l.status === 'ACTIVE')
    .reduce((sum, l) => sum + l.remainingBalance, 0);

  const cash = db.branch.tellerCashDrawer + db.branch.vaultCash;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-teal-600" /> Regulatory Financial Statements & Reports
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time Balance Sheet, Income Statement, and WOCCU PEARLS regulatory ratios.
          </p>
        </div>
        <div className="flex space-x-2">
          {(['BALANCE_SHEET', 'INCOME_STATEMENT', 'REGULATORY'] as const).map(r => (
            <button
              key={r}
              onClick={() => setActiveReport(r)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                activeReport === r
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {r.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {activeReport === 'BALANCE_SHEET' && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-slate-900">Statement of Financial Position (Balance Sheet)</h3>
            <p className="text-xs text-slate-500">As of {new Date().toISOString().split('T')[0]} • Branch {db.branch.id}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Assets */}
            <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center">
                <Landmark className="w-4 h-4 mr-1.5 text-teal-600" /> Assets
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-600">Teller Cash & Vault Reserves</span>
                  <span className="font-mono font-bold text-slate-900">${cash.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-600">Micro-Loans Receivable (Net)</span>
                  <span className="font-mono font-bold text-slate-900">${totalLoans.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-600">Central Bank Liquidity Reserves</span>
                  <span className="font-mono font-bold text-slate-900">$125,000.00</span>
                </div>
                <div className="flex justify-between pt-2 font-bold text-slate-900 text-sm">
                  <span>Total Assets</span>
                  <span className="font-mono">${(cash + totalLoans + 125000).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>

            {/* Liabilities & Equity */}
            <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center">
                <Shield className="w-4 h-4 mr-1.5 text-teal-600" /> Liabilities & Member Equity
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-600">Member Voluntary Savings & Term Deposits</span>
                  <span className="font-mono font-bold text-slate-900">${totalSavings.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-600">Member Share Capital (Pokok & Wajib)</span>
                  <span className="font-mono font-bold text-slate-900">${totalShareCapital.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-600">Statutory & Retained Earnings Reserve</span>
                  <span className="font-mono font-bold text-slate-900">$45,200.00</span>
                </div>
                <div className="flex justify-between pt-2 font-bold text-slate-900 text-sm">
                  <span>Total Liabilities & Equity</span>
                  <span className="font-mono">${(totalSavings + totalShareCapital + 45200).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeReport === 'INCOME_STATEMENT' && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-slate-900">Statement of Operations (Income Statement)</h3>
            <p className="text-xs text-slate-500">Year-to-Date Financial Performance • FY 2026</p>
          </div>

          <div className="space-y-4 max-w-2xl">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-100 font-semibold text-slate-800">
                <span>Interest Income from Micro-Loans</span>
                <span className="font-mono text-emerald-600">$42,500.00</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100 font-semibold text-slate-800">
                <span>Fee & Membership Onboarding Income</span>
                <span className="font-mono text-emerald-600">$8,400.00</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100 font-semibold text-slate-800">
                <span>Less: Interest Expense on Savings & Term Deposits</span>
                <span className="font-mono text-red-600">($12,300.00)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100 font-semibold text-slate-800">
                <span>Less: Operational & Branch Expenses</span>
                <span className="font-mono text-red-600">($14,100.00)</span>
              </div>
              <div className="flex justify-between pt-3 text-sm font-bold text-slate-900 bg-teal-50 p-4 rounded-xl border border-teal-100">
                <span>Net Cooperative Surplus (SHU Pool)</span>
                <span className="font-mono text-teal-800">$24,500.00</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeReport === 'REGULATORY' && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-slate-900">WOCCU PEARLS & Regulatory Ratios</h3>
            <p className="text-xs text-slate-500">Global Credit Union Compliance Standards</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <span className="text-xs font-bold text-slate-500 uppercase">Capital Adequacy (P)</span>
              <div className="text-2xl font-bold text-emerald-600 mt-1">21.4%</div>
              <p className="text-[11px] text-slate-500 mt-1">Target &gt; 10.0% (Strong capital buffer)</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <span className="text-xs font-bold text-slate-500 uppercase">Asset Quality (E)</span>
              <div className="text-2xl font-bold text-teal-600 mt-1">1.2%</div>
              <p className="text-[11px] text-slate-500 mt-1">Non-Performing Loans &lt; 5.0%</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <span className="text-xs font-bold text-slate-500 uppercase">Liquidity Reserves (L)</span>
              <div className="text-2xl font-bold text-blue-600 mt-1">28.5%</div>
              <p className="text-[11px] text-slate-500 mt-1">Target &gt; 15.0% liquid cash</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
