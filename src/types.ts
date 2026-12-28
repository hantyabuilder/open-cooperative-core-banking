export type Role = 'ADMIN' | 'TELLER' | 'CREDIT_COMMITTEE' | 'TREASURER_AUDITOR';

export interface Branch {
  id: string;
  name: string;
  currency: string;
  tellerCashDrawer: number;
  vaultCash: number;
  status: string;
  lastEodDate: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';
  kycStatus: 'VERIFIED' | 'PENDING' | 'REJECTED';
  joinDate: string;
  branchId: string;
  pinHash: string;
}

export interface Account {
  id: string;
  memberId: string;
  type: 'SIMPANAN_POKOK' | 'SIMPANAN_WAJIB' | 'SIMPANAN_SUKARELA' | 'TERM_DEPOSIT';
  name: string;
  balance: number;
  status: 'ACTIVE' | 'DORMANT' | 'CLOSED';
  interestRate: number;
  maturityDate?: string;
}

export interface Loan {
  id: string;
  memberId: string;
  productName: string;
  principal: number;
  remainingBalance: number;
  interestRate: number;
  termMonths: number;
  monthlyInstallment: number;
  status: 'PENDING_COMMITTEE' | 'ACTIVE' | 'PAID' | 'DEFAULTED';
  disbursementDate: string | null;
  collateralType: string;
  collateralValue: number;
}

export interface LedgerTx {
  id: string;
  date: string;
  ref: string;
  description: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  tellerId: string;
  branchId: string;
}

export interface ShuRun {
  id: string;
  year: number;
  netSurplus: number;
  memberAllocationPct: number;
  reserveFundPct: number;
  educationFundPct: number;
  status: 'DISTRIBUTED' | 'PENDING';
  distributionDate: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: Role;
  action: string;
  details: string;
}

export interface DatabaseState {
  branch: Branch;
  members: Member[];
  accounts: Account[];
  loans: Loan[];
  ledger: LedgerTx[];
  shuRuns: ShuRun[];
  auditLogs: AuditLog[];
}
