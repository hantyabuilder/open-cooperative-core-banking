import React, { useState } from 'react';
import { DatabaseState, ShuRun } from '../types';
import { PieChart, Award, Sparkles, Printer, CheckCircle } from 'lucide-react';
import { triggerConfetti, generateShuCertificatePdf } from '../utils/exports';

interface ShuDividendViewProps {
  db: DatabaseState;
  onRefresh: () => void;
}

export const ShuDividendView: React.FC<ShuDividendViewProps> = ({ db, onRefresh }) => {
  const [isDistributing, setIsDistributing] = useState(false);
  const [selectedYear, setSelectedYear] = useState('2026');
  const [netSurplus, setNetSurplus] = useState('185000');
  const [activeRun, setActiveRun] = useState<ShuRun | null>(db.shuRuns[0] || null);

  const handleRunShu = async () => {
    setIsDistributing(true);
    try {
      const res = await fetch('/api/engine/distribute-shu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year: parseInt(selectedYear),
          netSurplus: parseFloat(netSurplus),
          memberAllocationPct: 0.70
        })
      });
      const data = await res.json();
      if (data.success) {
        setActiveRun(data.shuRun);
        triggerConfetti();
        onRefresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsDistributing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <PieChart className="w-5 h-5 mr-2 text-teal-600" /> Annual Cooperative Surplus / SHU Dividend Engine
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Sisa Hasil Usaha (SHU) patronage refund profit-sharing prorated by member share capital contributions.
          </p>
        </div>
        <button
          onClick={handleRunShu}
          disabled={isDistributing}
          className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-500 hover:to-emerald-400 text-white font-bold rounded-xl text-xs shadow-lg shadow-teal-600/20 transition disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isDistributing ? 'Calculating SHU...' : 'Run Annual SHU Distribution'}</span>
        </button>
      </div>

      {activeRun && (
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 p-6 rounded-2xl shadow-xl text-white border border-teal-500/20 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full text-xs font-semibold border border-teal-500/30">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>FY{activeRun.year} SHU Distribution Completed</span>
            </div>
            <h3 className="text-2xl font-bold">Total Net Surplus: ${activeRun.netSurplus.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
            <p className="text-slate-300 text-xs">
              70% Member Patronage Dividend (${(activeRun.netSurplus * 0.70).toLocaleString('en-US', { minimumFractionDigits: 2 })}) • 20% Statutory Reserve • 10% Education Fund
            </p>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-teal-300 bg-slate-800/80 px-4 py-3 rounded-xl border border-slate-700">
            <div>Distribution Date: {activeRun.distributionDate}</div>
            <div>Status: {activeRun.status}</div>
          </div>
        </div>
      )}

      {/* Member SHU Dividend Certificates Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 font-bold text-sm text-slate-800 flex items-center justify-between">
          <span>Member SHU Dividend Allocations & Certificate Generator</span>
          <span className="text-xs font-normal text-slate-500">Pr-rated by Share Capital Balances</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="p-4">Member ID & Name</th>
                <th className="p-4">Tier</th>
                <th className="p-4">Share Capital Base</th>
                <th className="p-4">Estimated SHU Dividend</th>
                <th className="p-4 text-right">Certificate PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {db.members.map(member => {
                const shareBalance = db.accounts
                  .filter(a => a.memberId === member.id && (a.type === 'SIMPANAN_POKOK' || a.type === 'SIMPANAN_WAJIB'))
                  .reduce((sum, a) => sum + a.balance, 0);
                const estimatedDiv = shareBalance * 0.125;
                return (
                  <tr key={member.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{member.name}</div>
                      <div className="text-slate-400 font-mono text-[11px]">{member.id}</div>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700">
                        <Award className="w-3 h-3 mr-1" /> {member.tier}
                      </span>
                    </td>
                    <td className="p-4 font-mono font-bold text-slate-800">
                      ${shareBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 font-mono font-bold text-teal-600 text-sm">
                      ${estimatedDiv.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => generateShuCertificatePdf(member, activeRun || db.shuRuns[0], shareBalance)}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold rounded-lg text-xs transition border border-teal-200 shadow-sm"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Download Certificate</span>
                      </button>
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
