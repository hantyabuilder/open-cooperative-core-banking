import React, { useState } from 'react';
import { DatabaseState, Member, Account, Loan, ShuRun } from '../types';
import { Globe, Lock, ShieldCheck, Wallet, Award, Printer, ArrowRight } from 'lucide-react';
import { generateMemberPassbookPdf, generateShuCertificatePdf } from '../utils/exports';

interface PublicMemberPortalViewProps {
  db: DatabaseState;
}

export const PublicMemberPortalView: React.FC<PublicMemberPortalViewProps> = () => {
  const [memberId, setMemberId] = useState('MEM-1001');
  const [pin, setPin] = useState('1234');
  const [portalData, setPortalData] = useState<{
    member: Member;
    accounts: Account[];
    loans: Loan[];
    shuRuns: ShuRun[];
  } | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/member-portal/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ memberId, pin })
      });
      const data = await res.json();
      if (data.success) {
        setPortalData({
          member: data.member,
          accounts: data.accounts,
          loans: data.loans,
          shuRuns: data.shuRuns
        });
      } else {
        setError(data.error || 'Authentication failed');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 p-8 rounded-3xl shadow-xl text-white border border-teal-500/20 text-center">
        <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-300 flex items-center justify-center mx-auto mb-4 border border-teal-500/30 shadow-lg">
          <Globe className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight">Cooperative Member Self-Service Portal</h2>
        <p className="text-slate-300 text-xs mt-1 max-w-lg mx-auto">
          Securely check your savings balances, mandatory share status, active micro-loans, and download your annual SHU dividend certificates.
        </p>
      </div>

      {!portalData ? (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 max-w-md mx-auto">
          <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center">
            <Lock className="w-4 h-4 mr-2 text-teal-600" /> Member Authentication
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            Enter your Cooperative Member ID (e.g. <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-teal-700">MEM-1001</code> to <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-teal-700">MEM-1025</code>) and PIN (<code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-teal-700">1234</code>).
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Member ID</label>
              <input
                type="text"
                required
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Secure PIN</label>
              <input
                type="password"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono outline-none focus:border-teal-500"
              />
            </div>

            {error && <div className="text-xs text-red-600 font-medium bg-red-50 p-3 rounded-xl border border-red-200">{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-teal-600/20 transition flex items-center justify-center space-x-2"
            >
              <span>{loading ? 'Authenticating...' : 'Access Member Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Member Profile Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-bold mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>KYC Verified • Member ID: {portalData.member.id}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">{portalData.member.name}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{portalData.member.email} • {portalData.member.phone}</p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                <Award className="w-4 h-4 mr-1.5" /> {portalData.member.tier} Tier
              </span>
              <button
                onClick={() => setPortalData(null)}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition"
              >
                Sign Out
              </button>
            </div>
          </div>

          {/* Accounts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {portalData.accounts.map(acc => (
              <div key={acc.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-slate-400">{acc.id}</span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-teal-50 text-teal-700 rounded-md">{acc.type}</span>
                </div>
                <h4 className="font-bold text-slate-800 text-sm">{acc.name}</h4>
                <div className="text-xl font-bold font-mono text-slate-900">
                  ${acc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                {acc.interestRate > 0 && (
                  <div className="text-[11px] text-emerald-600 font-medium">Yield: {(acc.interestRate * 100).toFixed(1)}% p.a.</div>
                )}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => generateMemberPassbookPdf(portalData.member, portalData.accounts, portalData.loans)}
              className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-md transition"
            >
              <Printer className="w-4 h-4" />
              <span>Download Official Passbook PDF</span>
            </button>
            <button
              onClick={() => generateShuCertificatePdf(portalData.member, portalData.shuRuns[0], portalData.accounts.filter(a => a.type.includes('POKOK') || a.type.includes('WAJIB')).reduce((s, a) => s + a.balance, 0))}
              className="flex items-center space-x-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs shadow-md transition"
            >
              <Award className="w-4 h-4 text-teal-400" />
              <span>Download Annual SHU Certificate PDF</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
