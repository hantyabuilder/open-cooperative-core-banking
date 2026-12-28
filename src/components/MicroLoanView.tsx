import React, { useState } from 'react';
import { DatabaseState, Loan } from '../types';
import { Shield, CheckCircle, PlusCircle, AlertTriangle } from 'lucide-react';

interface MicroLoanViewProps {
  db: DatabaseState;
  onRefresh: () => void;
}

export const MicroLoanView: React.FC<MicroLoanViewProps> = ({ db, onRefresh }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [memberId, setMemberId] = useState(db.members[0]?.id || '');
  const [productName, setProductName] = useState('Micro-Business Working Capital Advance');
  const [principal, setPrincipal] = useState('10000');
  const [interestRate, setInterestRate] = useState('0.12');
  const [termMonths, setTermMonths] = useState('12');

  const handleApplyLoan = async (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(principal);
    if (isNaN(p) || p <= 0) return;

    // Calculate share collateral (3x share multiplier validation)
    const memberShares = db.accounts
      .filter(a => a.memberId === memberId && (a.type === 'SIMPANAN_POKOK' || a.type === 'SIMPANAN_WAJIB'))
      .reduce((sum, a) => sum + a.balance, 0);

    const maxAllowed = memberShares * 3;
    if (p > maxAllowed) {
      alert(`Loan principal ($${p}) exceeds 3x Share Multiplier limit ($${maxAllowed}) for member ${memberId}. Please require additional share capital deposits.`);
      return;
    }

    try {
      const res = await fetch('/api/loans/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          memberId,
          productName,
          principal: p,
          interestRate: parseFloat(interestRate),
          termMonths: parseInt(termMonths),
          collateralType: 'Share Collateral (3x Multiplier)',
          collateralValue: memberShares * 3
        })
      });
      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        setPrincipal('10000');
        onRefresh();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveLoan = async (loanId: string) => {
    try {
      const res = await fetch(`/api/loans/${loanId}/approve`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        onRefresh();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-teal-600" /> Credit Committee & Micro-Loan Underwriting
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Enforces 3x share capital collateral ratios, loan approval workflows, and amortization schedules.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-md shadow-teal-600/20 transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Loan Application</span>
        </button>
      </div>

      {/* Loans Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="p-4">Loan ID & Member</th>
                <th className="p-4">Product Name</th>
                <th className="p-4">Principal & Balance</th>
                <th className="p-4">Rate & Term</th>
                <th className="p-4">Monthly Payment</th>
                <th className="p-4">Status & Collateral</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {db.loans.map(loan => {
                const member = db.members.find(m => m.id === loan.memberId);
                return (
                  <tr key={loan.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{member ? member.name : 'Unknown'}</div>
                      <div className="text-slate-400 font-mono text-[11px]">{loan.id} ({loan.memberId})</div>
                    </td>
                    <td className="p-4 font-semibold text-slate-800">{loan.productName}</td>
                    <td className="p-4 font-mono">
                      <div className="font-bold text-slate-900">${loan.principal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
                      <div className="text-[11px] text-slate-400">Rem: ${loan.remainingBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
                    </td>
                    <td className="p-4 font-mono">
                      <div>{(loan.interestRate * 100).toFixed(1)}% p.a.</div>
                      <div className="text-[11px] text-slate-400">{loan.termMonths} Months</div>
                    </td>
                    <td className="p-4 font-mono font-bold text-teal-600">
                      ${loan.monthlyInstallment.toLocaleString('en-US', { minimumFractionDigits: 2 })} / mo
                    </td>
                    <td className="p-4">
                      <div>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          loan.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' :
                          loan.status === 'PENDING_COMMITTEE' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {loan.status}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1">{loan.collateralType}</div>
                    </td>
                    <td className="p-4 text-right">
                      {loan.status === 'PENDING_COMMITTEE' ? (
                        <button
                          onClick={() => handleApproveLoan(loan.id)}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs shadow-sm transition flex items-center space-x-1 ml-auto"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Approve & Disburse</span>
                        </button>
                      ) : (
                        <span className="text-slate-400 font-mono text-[11px]">Disbursed</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Loan Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">New Micro-Loan Application</h3>
            <p className="text-xs text-slate-500 mb-4">
              Underwritten against cooperative share capital accounts with automated 3x collateral multiplier validation.
            </p>

            <form onSubmit={handleApplyLoan} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Borrowing Member</label>
                <select
                  value={memberId}
                  onChange={(e) => setMemberId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500 font-semibold"
                >
                  {db.members.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.id} - {m.name} ({m.tier})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Loan Product</label>
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Principal Amount ($)</label>
                <input
                  type="number"
                  step="100"
                  required
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Interest Rate (p.a.)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Term (Months)</label>
                  <input
                    type="number"
                    required
                    value={termMonths}
                    onChange={(e) => setTermMonths(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500 font-mono"
                  />
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-amber-900 text-[11px] flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Loans are strictly capped at 3x the member's total Simpanan Pokok & Simpanan Wajib share capital balance.</span>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-md transition"
                >
                  Submit for Credit Approval
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
