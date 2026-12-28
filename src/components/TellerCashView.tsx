import React, { useState } from 'react';
import { DatabaseState, LedgerTx } from '../types';
import { CreditCard, ArrowRightLeft, DollarSign, Printer, CheckCircle } from 'lucide-react';
import { generateTellerReceiptPdf } from '../utils/exports';

interface TellerCashViewProps {
  db: DatabaseState;
  onRefresh: () => void;
}

export const TellerCashView: React.FC<TellerCashViewProps> = ({ db, onRefresh }) => {
  const [txType, setTxType] = useState<'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER'>('DEPOSIT');
  const [selectedAccountId, setSelectedAccountId] = useState(db.accounts[0]?.id || '');
  const [targetAccountId, setTargetAccountId] = useState(db.accounts[1]?.id || '');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [lastTx, setLastTx] = useState<LedgerTx | null>(null);

  const handleSubmitTx = async (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;

    try {
      const res = await fetch('/api/teller/transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: txType,
          accountId: selectedAccountId,
          targetAccountId: txType === 'TRANSFER' ? targetAccountId : undefined,
          amount: numAmount,
          description: description || `${txType} transaction`,
          tellerId: 'teller_admin'
        })
      });
      const data = await res.json();
      if (data.success) {
        setLastTx(data.transaction);
        setAmount('');
        setDescription('');
        onRefresh();
      } else {
        alert(data.error || 'Transaction failed');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Transaction Form */}
      <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center">
            <CreditCard className="w-5 h-5 mr-2 text-teal-600" /> Teller Cash Desk
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Process atomic double-entry deposits, withdrawals, and member transfers.
          </p>
        </div>

        {/* Till Drawer Status Box */}
        <div className="bg-slate-900 text-white p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase text-slate-400">Drawer #1 Cash Balance</span>
            <div className="text-xl font-bold text-teal-400">
              ${db.branch.tellerCashDrawer.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
            💵
          </div>
        </div>

        <form onSubmit={handleSubmitTx} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Transaction Type</label>
            <div className="grid grid-cols-3 gap-2">
              {(['DEPOSIT', 'WITHDRAWAL', 'TRANSFER'] as const).map(t => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setTxType(t)}
                  className={`py-2 rounded-xl text-xs font-bold transition border ${
                    txType === t
                      ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Primary Account</label>
            <select
              value={selectedAccountId}
              onChange={(e) => setSelectedAccountId(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500 font-semibold"
            >
              {db.accounts.map(acc => {
                const mem = db.members.find(m => m.id === acc.memberId);
                return (
                  <option key={acc.id} value={acc.id}>
                    {acc.id} - {mem ? mem.name : ''} ({acc.type}) [${acc.balance.toFixed(2)}]
                  </option>
                );
              })}
            </select>
          </div>

          {txType === 'TRANSFER' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Target Account</label>
              <select
                value={targetAccountId}
                onChange={(e) => setTargetAccountId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500 font-semibold"
              >
                {db.accounts.filter(a => a.id !== selectedAccountId).map(acc => {
                  const mem = db.members.find(m => m.id === acc.memberId);
                  return (
                    <option key={acc.id} value={acc.id}>
                      {acc.id} - {mem ? mem.name : ''} ({acc.type})
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Amount ($)</label>
            <div className="relative">
              <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="number"
                step="0.01"
                required
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500 font-mono font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Transaction Description</label>
            <input
              type="text"
              placeholder="e.g. Over-the-counter cash deposit"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-teal-600/20 transition flex items-center justify-center space-x-2"
          >
            <ArrowRightLeft className="w-4 h-4" />
            <span>Process Double-Entry Transaction</span>
          </button>
        </form>

        {lastTx && (
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-emerald-900 text-xs font-bold">
              <span className="flex items-center"><CheckCircle className="w-4 h-4 mr-1 text-emerald-600" /> Transaction Successful</span>
              <span className="font-mono">{lastTx.ref}</span>
            </div>
            <p className="text-[11px] text-slate-600">{lastTx.description}</p>
            <button
              onClick={() => generateTellerReceiptPdf(lastTx)}
              className="w-full py-2 bg-white hover:bg-slate-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Teller Receipt PDF</span>
            </button>
          </div>
        )}
      </div>

      {/* Recent Teller Ledger Activity */}
      <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center">
          <CreditCard className="w-4 h-4 mr-2 text-teal-600" /> Today's Teller Journal & Ledger Stream
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="p-3">Ref & Time</th>
                <th className="p-3">Description</th>
                <th className="p-3">Debit / Credit Accounts</th>
                <th className="p-3 text-right">Amount</th>
                <th className="p-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {db.ledger.slice(0, 8).map(tx => (
                <tr key={tx.id} className="hover:bg-slate-50/50 transition">
                  <td className="p-3">
                    <div className="font-mono font-bold text-slate-900">{tx.ref}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{tx.date}</div>
                  </td>
                  <td className="p-3 font-medium text-slate-800">{tx.description}</td>
                  <td className="p-3 font-mono text-[11px] text-slate-500">
                    <div>DR: {tx.debitAccount}</div>
                    <div>CR: {tx.creditAccount}</div>
                  </td>
                  <td className="p-3 text-right font-mono font-bold text-slate-900">
                    ${tx.amount.toFixed(2)}
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => generateTellerReceiptPdf(tx)}
                      className="p-1.5 bg-slate-100 hover:bg-teal-50 hover:text-teal-700 text-slate-600 rounded-lg transition"
                      title="Print PDF Receipt"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
