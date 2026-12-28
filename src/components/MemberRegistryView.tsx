import React, { useState } from 'react';
import { DatabaseState, Member } from '../types';
import { Users, UserPlus, Search, FileText, ShieldCheck, Award } from 'lucide-react';
import { generateMemberPassbookPdf } from '../utils/exports';

interface MemberRegistryViewProps {
  db: DatabaseState;
  onRefresh: () => void;
}

export const MemberRegistryView: React.FC<MemberRegistryViewProps> = ({ db, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTier, setSelectedTier] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newTier, setNewTier] = useState<'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM'>('SILVER');

  const filteredMembers = db.members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || m.id.toLowerCase().includes(searchTerm.toLowerCase()) || m.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = selectedTier === 'ALL' || m.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  const handleCreateMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;

    try {
      const res = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newName,
          email: newEmail || `${newName.toLowerCase().replace(/\s+/g, '')}@coop.org`,
          phone: newPhone || '+1-555-0199',
          tier: newTier,
          operator: 'admin@example.com'
        })
      });
      const data = await res.json();
      if (data.success) {
        setNewName('');
        setNewEmail('');
        setNewPhone('');
        setIsModalOpen(false);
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
            <Users className="w-5 h-5 mr-2 text-teal-600" /> Member Registry & KYC Accounts
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage cooperative members, KYC verification IDs, share tiers, and automated share accounts.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-md shadow-teal-600/20 transition"
        >
          <UserPlus className="w-4 h-4" />
          <span>Onboard New Member</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by name, ID or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-teal-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <span className="text-xs font-medium text-slate-500">Tier:</span>
          <select
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-teal-500"
          >
            <option value="ALL">All Tiers</option>
            <option value="BRONZE">Bronze</option>
            <option value="SILVER">Silver</option>
            <option value="GOLD">Gold</option>
            <option value="PLATINUM">Platinum</option>
          </select>
        </div>
      </div>

      {/* Member Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="p-4">Member ID & Name</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Tier</th>
                <th className="p-4">KYC Status</th>
                <th className="p-4">Join Date</th>
                <th className="p-4 text-right">Passbook PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredMembers.map((member) => {
                const memberAccounts = db.accounts.filter(a => a.memberId === member.id);
                const memberLoans = db.loans.filter(l => l.memberId === member.id);
                return (
                  <tr key={member.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{member.name}</div>
                      <div className="text-slate-400 font-mono text-[11px]">{member.id}</div>
                    </td>
                    <td className="p-4">
                      <div>{member.email}</div>
                      <div className="text-slate-400 text-[11px]">{member.phone}</div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        member.tier === 'PLATINUM' ? 'bg-purple-100 text-purple-700' :
                        member.tier === 'GOLD' ? 'bg-amber-100 text-amber-700' :
                        member.tier === 'SILVER' ? 'bg-slate-200 text-slate-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        <Award className="w-3 h-3 mr-1" /> {member.tier}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-md">
                        <ShieldCheck className="w-3 h-3 mr-1" /> {member.kycStatus}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-slate-500">{member.joinDate}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => generateMemberPassbookPdf(member, memberAccounts, memberLoans)}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold rounded-lg text-xs transition border border-teal-200 shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Passbook PDF</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Onboard Member Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Onboard New Cooperative Member</h3>
            <p className="text-xs text-slate-500 mb-4">
              Registers member KYC and automatically generates Principal (Pokok), Mandatory (Wajib), and Voluntary (Sukarela) share accounts.
            </p>

            <form onSubmit={handleCreateMember} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Arthur Pendelton"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="arthur@coop.org"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="+1-555-0199"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Membership Tier</label>
                <select
                  value={newTier}
                  onChange={(e) => setNewTier(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-teal-500 font-semibold"
                >
                  <option value="BRONZE">Bronze Tier</option>
                  <option value="SILVER">Silver Tier</option>
                  <option value="GOLD">Gold Tier</option>
                  <option value="PLATINUM">Platinum Tier</option>
                </select>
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
                  Confirm Onboarding
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
