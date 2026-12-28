import React from 'react';
import { Shield, Landmark, Users, Wallet, CreditCard, PieChart, BookOpen, FileText, Globe, Bot, LogOut } from 'lucide-react';
import { Role } from '../types';

interface NavbarProps {
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCopilot: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRole, setCurrentRole, activeTab, setActiveTab, onOpenCopilot }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Landmark },
    { id: 'members', label: 'Members & KYC', icon: Users },
    { id: 'savings', label: 'Savings & Deposits', icon: Wallet },
    { id: 'teller', label: 'Teller Cash Desk', icon: CreditCard },
    { id: 'loans', label: 'Credit & Loans', icon: Shield },
    { id: 'shu', label: 'SHU Dividends', icon: PieChart },
    { id: 'ledger', label: 'General Ledger', icon: BookOpen },
    { id: 'reports', label: 'Regulatory Reports', icon: FileText },
    { id: 'portal', label: 'Member Portal', icon: Globe },
    { id: 'docs', label: 'GitHub & Docs', icon: FileText },
  ];

  return (
    <header className="bg-slate-900 text-white shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Landmark className="w-6 h-6 text-slate-950 font-bold" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-teal-400 to-emerald-300 bg-clip-text text-transparent">
                OpenCoop Core
              </span>
              <span className="text-xs block text-slate-400 font-mono">v1.0 Cooperative Banking Engine</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* AI Copilot Button */}
            <button
              onClick={onOpenCopilot}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-medium hover:bg-teal-500/30 transition shadow-sm"
            >
              <Bot className="w-4 h-4 text-teal-400" />
              <span>AI Core Copilot</span>
            </button>

            {/* Role Switcher */}
            <div className="flex items-center space-x-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              <span className="text-xs text-slate-400 font-mono uppercase">Role:</span>
              <select
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value as Role)}
                className="bg-slate-900 text-teal-300 text-xs font-semibold rounded px-2 py-1 outline-none border border-slate-700 cursor-pointer"
              >
                <option value="ADMIN">ADMIN (Full Access)</option>
                <option value="TELLER">TELLER (Cash & Deposits)</option>
                <option value="CREDIT_COMMITTEE">CREDIT COMMITTEE (Loans)</option>
                <option value="TREASURER_AUDITOR">TREASURER / AUDITOR</option>
              </select>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 overflow-x-auto py-2 border-t border-slate-800 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
