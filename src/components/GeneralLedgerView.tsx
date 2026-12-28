import React, { useState } from 'react';
import { DatabaseState } from '../types';
import { BookOpen, Search, Download } from 'lucide-react';
import { exportCsv } from '../utils/exports';

interface GeneralLedgerViewProps {
  db: DatabaseState;
}

export const GeneralLedgerView: React.FC<GeneralLedgerViewProps> = ({ db }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTxns = db.ledger.filter(tx => 
    tx.ref.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.debitAccount.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.creditAccount.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportLedgerCsv = () => {
    const rows = db.ledger.map(tx => ({
      TransactionID: tx.id,
      Date: tx.date,
      Reference: tx.ref,
      Description: tx.description,
      DebitAccount: tx.debitAccount,
      CreditAccount: tx.creditAccount,
      Amount: tx.amount,
      TellerId: tx.tellerId,
      BranchId: tx.branchId
    }));
    exportCsv('cooperative-general-ledger.csv', rows);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-teal-600" /> Double-Entry General Ledger & Trial Balance
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Immutable accounting journal ensuring strict debits equal credits for every cooperative transaction.
          </p>
        </div>
        <button
          onClick={handleExportLedgerCsv}
          className="flex items-center space-x-2 px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-md shadow-teal-600/20 transition"
        >
          <Download className="w-4 h-4" />
          <span>Export Ledger CSV</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by reference, description or account..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-teal-500"
          />
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="p-4">Transaction Ref & Date</th>
                <th className="p-4">Description</th>
                <th className="p-4">Debit Account</th>
                <th className="p-4">Credit Account</th>
                <th className="p-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredTxns.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-50/50 transition">
                  <td className="p-4">
                    <div className="font-mono font-bold text-slate-900">{tx.ref}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{tx.date}</div>
                  </td>
                  <td className="p-4 font-medium text-slate-800">{tx.description}</td>
                  <td className="p-4 font-mono text-emerald-700 font-semibold">{tx.debitAccount}</td>
                  <td className="p-4 font-mono text-blue-700 font-semibold">{tx.creditAccount}</td>
                  <td className="p-4 text-right font-mono font-bold text-slate-900 text-sm">
                    ${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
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
