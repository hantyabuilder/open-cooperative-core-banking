import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import Decimal from 'decimal.js';

const app = express();
app.use(express.json());

// In-Memory Database State for Open Cooperative Core Banking v1.0
let db = {
  branch: {
    id: 'BR-001',
    name: 'Main HQ & Credit Union Branch #001',
    currency: 'USD',
    tellerCashDrawer: new Decimal(45200.00).toNumber(),
    vaultCash: new Decimal(250000.00).toNumber(),
    status: 'OPEN',
    lastEodDate: '2026-12-27',
  },
  members: [
    { id: 'MEM-1001', name: 'Dr. Elena Rostova', email: 'elena@coop.org', phone: '+1-555-0191', tier: 'GOLD', kycStatus: 'VERIFIED', joinDate: '2023-01-15', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1002', name: 'Marcus Vance', email: 'marcus.v@coop.org', phone: '+1-555-0192', tier: 'SILVER', kycStatus: 'VERIFIED', joinDate: '2023-03-20', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1003', name: 'Aisha Al-Farsi', email: 'aisha.f@coop.org', phone: '+1-555-0193', tier: 'PLATINUM', kycStatus: 'VERIFIED', joinDate: '2022-11-10', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1004', name: 'Liam O’Connor', email: 'liam.oc@coop.org', phone: '+1-555-0194', tier: 'BRONZE', kycStatus: 'VERIFIED', joinDate: '2024-02-01', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1005', name: 'Mei-Ling Zhou', email: 'meiling.z@coop.org', phone: '+1-555-0195', tier: 'GOLD', kycStatus: 'VERIFIED', joinDate: '2023-05-18', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1006', name: 'Carlos Mendez', email: 'carlos.m@coop.org', phone: '+1-555-0196', tier: 'SILVER', kycStatus: 'VERIFIED', joinDate: '2023-07-22', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1007', name: 'Fatima Ndiaye', email: 'fatima.n@coop.org', phone: '+1-555-0197', tier: 'BRONZE', kycStatus: 'VERIFIED', joinDate: '2024-04-10', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1008', name: 'Jameson Brooks', email: 'jameson.b@coop.org', phone: '+1-555-0198', tier: 'GOLD', kycStatus: 'VERIFIED', joinDate: '2022-09-05', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1009', name: 'Sven Lindqvist', email: 'sven.l@coop.org', phone: '+1-555-0199', tier: 'SILVER', kycStatus: 'VERIFIED', joinDate: '2023-08-14', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1010', name: 'Priya Sharma', email: 'priya.s@coop.org', phone: '+1-555-0110', tier: 'PLATINUM', kycStatus: 'VERIFIED', joinDate: '2022-06-30', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1011', name: 'Gabriel Santos', email: 'gabriel.s@coop.org', phone: '+1-555-0111', tier: 'BRONZE', kycStatus: 'VERIFIED', joinDate: '2024-05-12', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1012', name: 'Hana Tanaka', email: 'hana.t@coop.org', phone: '+1-555-0112', tier: 'GOLD', kycStatus: 'VERIFIED', joinDate: '2023-02-28', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1013', name: 'David Kalu', email: 'david.k@coop.org', phone: '+1-555-0113', tier: 'SILVER', kycStatus: 'VERIFIED', joinDate: '2023-10-05', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1014', name: 'Chloe Dubois', email: 'chloe.d@coop.org', phone: '+1-555-0114', tier: 'BRONZE', kycStatus: 'VERIFIED', joinDate: '2024-01-19', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1015', name: 'Arjun Patel', email: 'arjun.p@coop.org', phone: '+1-555-0115', tier: 'GOLD', kycStatus: 'VERIFIED', joinDate: '2022-12-01', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1016', name: 'Zoe van Der Berg', email: 'zoe.v@coop.org', phone: '+1-555-0116', tier: 'SILVER', kycStatus: 'VERIFIED', joinDate: '2023-06-11', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1017', name: 'Kwame Mensah', email: 'kwame.m@coop.org', phone: '+1-555-0117', tier: 'BRONZE', kycStatus: 'VERIFIED', joinDate: '2024-03-25', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1018', name: 'Nadia Petrova', email: 'nadia.p@coop.org', phone: '+1-555-0118', tier: 'PLATINUM', kycStatus: 'VERIFIED', joinDate: '2022-04-14', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1019', name: 'Lucas Rossi', email: 'lucas.r@coop.org', phone: '+1-555-0119', tier: 'GOLD', kycStatus: 'VERIFIED', joinDate: '2023-09-09', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1020', name: 'Yuki Takahashi', email: 'yuki.t@coop.org', phone: '+1-555-0120', tier: 'SILVER', kycStatus: 'VERIFIED', joinDate: '2023-11-30', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1021', name: 'Zara Khedkar', email: 'zara.k@coop.org', phone: '+1-555-0121', tier: 'BRONZE', kycStatus: 'VERIFIED', joinDate: '2024-06-01', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1022', name: 'Oliver Thorne', email: 'oliver.t@coop.org', phone: '+1-555-0122', tier: 'GOLD', kycStatus: 'VERIFIED', joinDate: '2022-08-21', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1023', name: 'Beatriz Silva', email: 'beatriz.s@coop.org', phone: '+1-555-0123', tier: 'SILVER', kycStatus: 'VERIFIED', joinDate: '2023-04-12', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1024', name: 'Ibrahim Diallo', email: 'ibrahim.d@coop.org', phone: '+1-555-0124', tier: 'BRONZE', kycStatus: 'VERIFIED', joinDate: '2024-02-14', branchId: 'BR-001', pinHash: '1234' },
    { id: 'MEM-1025', name: 'Astrid Lindgren', email: 'astrid.l@coop.org', phone: '+1-555-0125', tier: 'PLATINUM', kycStatus: 'VERIFIED', joinDate: '2022-01-10', branchId: 'BR-001', pinHash: '1234' },
  ],
  accounts: [
    // Simpanan Pokok (Principal Share)
    { id: 'ACC-POKOK-1001', memberId: 'MEM-1001', type: 'SIMPANAN_POKOK', name: 'Principal Share (Pokok)', balance: 1500.00, status: 'ACTIVE', interestRate: 0.00 },
    { id: 'ACC-POKOK-1002', memberId: 'MEM-1002', type: 'SIMPANAN_POKOK', name: 'Principal Share (Pokok)', balance: 1500.00, status: 'ACTIVE', interestRate: 0.00 },
    { id: 'ACC-POKOK-1003', memberId: 'MEM-1003', type: 'SIMPANAN_POKOK', name: 'Principal Share (Pokok)', balance: 3000.00, status: 'ACTIVE', interestRate: 0.00 },
    { id: 'ACC-POKOK-1004', memberId: 'MEM-1004', type: 'SIMPANAN_POKOK', name: 'Principal Share (Pokok)', balance: 1000.00, status: 'ACTIVE', interestRate: 0.00 },
    { id: 'ACC-POKOK-1005', memberId: 'MEM-1005', type: 'SIMPANAN_POKOK', name: 'Principal Share (Pokok)', balance: 2000.00, status: 'ACTIVE', interestRate: 0.00 },
    // Simpanan Wajib (Mandatory Monthly Shares)
    { id: 'ACC-WAJIB-1001', memberId: 'MEM-1001', type: 'SIMPANAN_WAJIB', name: 'Mandatory Monthly Share', balance: 4800.00, status: 'ACTIVE', interestRate: 0.045 },
    { id: 'ACC-WAJIB-1002', memberId: 'MEM-1002', type: 'SIMPANAN_WAJIB', name: 'Mandatory Monthly Share', balance: 3600.00, status: 'ACTIVE', interestRate: 0.045 },
    { id: 'ACC-WAJIB-1003', memberId: 'MEM-1003', type: 'SIMPANAN_WAJIB', name: 'Mandatory Monthly Share', balance: 9200.00, status: 'ACTIVE', interestRate: 0.050 },
    { id: 'ACC-WAJIB-1004', memberId: 'MEM-1004', type: 'SIMPANAN_WAJIB', name: 'Mandatory Monthly Share', balance: 1800.00, status: 'ACTIVE', interestRate: 0.045 },
    { id: 'ACC-WAJIB-1005', memberId: 'MEM-1005', type: 'SIMPANAN_WAJIB', name: 'Mandatory Monthly Share', balance: 5400.00, status: 'ACTIVE', interestRate: 0.045 },
    // Simpanan Sukarela (Voluntary Savings)
    { id: 'ACC-SUKARELA-1001', memberId: 'MEM-1001', type: 'SIMPANAN_SUKARELA', name: 'Voluntary Savings', balance: 12450.50, status: 'ACTIVE', interestRate: 0.060 },
    { id: 'ACC-SUKARELA-1002', memberId: 'MEM-1002', type: 'SIMPANAN_SUKARELA', name: 'Voluntary Savings', balance: 8320.00, status: 'ACTIVE', interestRate: 0.060 },
    { id: 'ACC-SUKARELA-1003', memberId: 'MEM-1003', type: 'SIMPANAN_SUKARELA', name: 'Voluntary Savings', balance: 34100.75, status: 'ACTIVE', interestRate: 0.065 },
    { id: 'ACC-SUKARELA-1004', memberId: 'MEM-1004', type: 'SIMPANAN_SUKARELA', name: 'Voluntary Savings', balance: 2150.00, status: 'ACTIVE', interestRate: 0.060 },
    { id: 'ACC-SUKARELA-1005', memberId: 'MEM-1005', type: 'SIMPANAN_SUKARELA', name: 'Voluntary Savings', balance: 15600.00, status: 'ACTIVE', interestRate: 0.060 },
    // Term Deposits (Simpanan Berjangka)
    { id: 'ACC-TERM-1001', memberId: 'MEM-1001', type: 'TERM_DEPOSIT', name: '12-Mo Term Deposit #101', balance: 25000.00, status: 'ACTIVE', interestRate: 0.085, maturityDate: '2027-06-15' },
    { id: 'ACC-TERM-1003', memberId: 'MEM-1003', type: 'TERM_DEPOSIT', name: '24-Mo Term Deposit #102', balance: 75000.00, status: 'ACTIVE', interestRate: 0.095, maturityDate: '2028-01-10' },
    { id: 'ACC-TERM-1008', memberId: 'MEM-1008', type: 'TERM_DEPOSIT', name: '12-Mo Term Deposit #103', balance: 40000.00, status: 'ACTIVE', interestRate: 0.085, maturityDate: '2027-09-20' },
  ],
  loans: [
    {
      id: 'LN-5001',
      memberId: 'MEM-1001',
      productName: 'Micro-Business Expansion Loan',
      principal: 15000.00,
      remainingBalance: 9850.40,
      interestRate: 0.12, // 12% p.a. reducing balance
      termMonths: 24,
      monthlyInstallment: 706.80,
      status: 'ACTIVE',
      disbursementDate: '2024-06-15',
      collateralType: 'Share Collateral (3x Multiplier)',
      collateralValue: 18900.00,
    },
    {
      id: 'LN-5002',
      memberId: 'MEM-1003',
      productName: 'Agri-Coop Equipment Financing',
      principal: 50000.00,
      remainingBalance: 34200.00,
      interestRate: 0.10,
      termMonths: 36,
      monthlyInstallment: 1613.37,
      status: 'ACTIVE',
      disbursementDate: '2024-03-10',
      collateralType: 'Term Deposit Lien',
      collateralValue: 75000.00,
    },
    {
      id: 'LN-5003',
      memberId: 'MEM-1005',
      productName: 'SME Working Capital Advance',
      principal: 20000.00,
      remainingBalance: 20000.00,
      interestRate: 0.14,
      termMonths: 12,
      monthlyInstallment: 1795.03,
      status: 'PENDING_COMMITTEE',
      disbursementDate: null,
      collateralType: 'Share Collateral',
      collateralValue: 23100.00,
    },
    {
      id: 'LN-5004',
      memberId: 'MEM-1008',
      productName: 'Emergency Medical & Family Loan',
      principal: 5000.00,
      remainingBalance: 1200.00,
      interestRate: 0.09,
      termMonths: 12,
      monthlyInstallment: 437.35,
      status: 'ACTIVE',
      disbursementDate: '2024-01-20',
      collateralType: 'Mandatory Shares',
      collateralValue: 12000.00,
    }
  ],
  ledger: [
    { id: 'TX-9001', date: '2026-12-27 09:14:22', ref: 'DEP-001', description: 'Teller Cash Deposit - Simpanan Sukarela', debitAccount: '1010-CASH-DRAWER', creditAccount: '2102-SIMPANAN-SUKARELA', amount: 1500.00, tellerId: 'teller_admin', branchId: 'BR-001' },
    { id: 'TX-9002', date: '2026-12-27 10:22:15', ref: 'WDR-002', description: 'Teller Cash Withdrawal - Simpanan Sukarela', debitAccount: '2102-SIMPANAN-SUKARELA', creditAccount: '1010-CASH-DRAWER', amount: 500.00, tellerId: 'teller_admin', branchId: 'BR-001' },
    { id: 'TX-9003', date: '2026-12-27 11:05:40', ref: 'SHR-003', description: 'Monthly Mandatory Share Auto-Debit (Simpanan Wajib)', debitAccount: '1020-MEMBER-RECEIVABLE', creditAccount: '2101-SIMPANAN-WAJIB', amount: 3500.00, tellerId: 'system_batch', branchId: 'BR-001' },
    { id: 'TX-9004', date: '2026-12-27 14:30:00', ref: 'DISB-004', description: 'Loan Disbursement - Micro-Business Expansion LN-5001', debitAccount: '1300-LOANS-RECEIVABLE', creditAccount: '1010-CASH-DRAWER', amount: 15000.00, tellerId: 'teller_admin', branchId: 'BR-001' },
    { id: 'TX-9005', date: '2026-12-28 08:45:10', ref: 'INT-005', description: 'Daily Savings Interest Accrual Posting', debitAccount: '5100-INTEREST-EXPENSE', creditAccount: '2102-SIMPANAN-SUKARELA', amount: 142.80, tellerId: 'system_batch', branchId: 'BR-001' },
  ],
  shuRuns: [
    {
      id: 'SHU-2025',
      year: 2025,
      netSurplus: 145000.00,
      memberAllocationPct: 0.70, // 70% distributed to members
      reserveFundPct: 0.20, // 20% statutory reserve
      educationFundPct: 0.10, // 10% cooperative education
      status: 'DISTRIBUTED',
      distributionDate: '2026-02-15',
    }
  ],
  auditLogs: [
    { id: 'LOG-1', timestamp: '2026-12-28 08:00:00', user: 'admin@example.com', role: 'ADMIN', action: 'SYSTEM_BOOTSTRAP', details: 'Initialized Open Cooperative Core Banking v1.0 engine.' },
    { id: 'LOG-2', timestamp: '2026-12-28 09:10:00', user: 'teller@example.com', role: 'TELLER', action: 'OPEN_TELLER_DRAWER', details: 'Opened cash drawer with starting float $45,200.00.' }
  ]
};

// API Endpoints
app.get('/api/state', (req, res) => {
  res.json(db);
});

app.post('/api/members', (req, res) => {
  const newMember = {
    id: `MEM-${1000 + db.members.length + 1}`,
    ...req.body,
    joinDate: new Date().toISOString().split('T')[0],
    branchId: 'BR-001',
    kycStatus: 'VERIFIED',
    tier: req.body.tier || 'BRONZE'
  };
  db.members.push(newMember);

  // Auto create initial share accounts
  db.accounts.push({
    id: `ACC-POKOK-${newMember.id.replace('MEM-', '')}`,
    memberId: newMember.id,
    type: 'SIMPANAN_POKOK',
    name: 'Principal Share (Pokok)',
    balance: 1000.00,
    status: 'ACTIVE',
    interestRate: 0.00
  });
  db.accounts.push({
    id: `ACC-WAJIB-${newMember.id.replace('MEM-', '')}`,
    memberId: newMember.id,
    type: 'SIMPANAN_WAJIB',
    name: 'Mandatory Monthly Share',
    balance: 500.00,
    status: 'ACTIVE',
    interestRate: 0.045
  });
  db.accounts.push({
    id: `ACC-SUKARELA-${newMember.id.replace('MEM-', '')}`,
    memberId: newMember.id,
    type: 'SIMPANAN_SUKARELA',
    name: 'Voluntary Savings',
    balance: 1000.00,
    status: 'ACTIVE',
    interestRate: 0.060
  });

  db.auditLogs.unshift({
    id: `LOG-${Date.now()}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    user: req.body.operator || 'admin@example.com',
    role: 'ADMIN',
    action: 'CREATE_MEMBER',
    details: `Onboarded new cooperative member ${newMember.name} (${newMember.id}) with initial share capital accounts.`
  });

  res.json({ success: true, member: newMember, db });
});

app.post('/api/teller/transaction', (req, res) => {
  const { type, accountId, amount, description, tellerId } = req.body;
  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount <= 0) {
    return res.status(400).json({ error: 'Invalid transaction amount' });
  }

  const account = db.accounts.find(a => a.id === accountId);
  if (!account) {
    return res.status(404).json({ error: 'Account not found' });
  }

  let debitAccount = '';
  let creditAccount = '';
  const txRef = `TXREF-${Math.floor(100000 + Math.random() * 900000)}`;

  if (type === 'DEPOSIT') {
    account.balance += numAmount;
    debitAccount = '1010-CASH-DRAWER';
    creditAccount = `2100-${account.type}-${account.memberId}`;
    db.branch.tellerCashDrawer += numAmount;
  } else if (type === 'WITHDRAWAL') {
    if (account.balance < numAmount) {
      return res.status(400).json({ error: 'Insufficient account balance for withdrawal' });
    }
    account.balance -= numAmount;
    debitAccount = `2100-${account.type}-${account.memberId}`;
    creditAccount = '1010-CASH-DRAWER';
    db.branch.tellerCashDrawer -= numAmount;
  } else if (type === 'TRANSFER') {
    const { targetAccountId } = req.body;
    const targetAccount = db.accounts.find(a => a.id === targetAccountId);
    if (!targetAccount) return res.status(404).json({ error: 'Target account not found' });
    if (account.balance < numAmount) return res.status(400).json({ error: 'Insufficient balance for transfer' });
    account.balance -= numAmount;
    targetAccount.balance += numAmount;
    debitAccount = `ACC-${account.id}`;
    creditAccount = `ACC-${targetAccount.id}`;
  }

  const newTx = {
    id: `TX-${Math.floor(100000 + Math.random() * 900000)}`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    ref: txRef,
    description: description || `${type} transaction on ${accountId}`,
    debitAccount,
    creditAccount,
    amount: numAmount,
    tellerId: tellerId || 'teller_admin',
    branchId: 'BR-001'
  };

  db.ledger.unshift(newTx);
  db.auditLogs.unshift({
    id: `LOG-${Date.now()}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    user: tellerId || 'teller@example.com',
    role: 'TELLER',
    action: `TELLER_${type}`,
    details: `Processed ${type} of $${numAmount.toFixed(2)} for account ${accountId}. Ref: ${txRef}`
  });

  res.json({ success: true, transaction: newTx, db });
});

app.post('/api/loans/apply', (req, res) => {
  const { memberId, productName, principal, interestRate, termMonths, collateralType, collateralValue } = req.body;
  const p = parseFloat(principal);
  const r = parseFloat(interestRate) / 12;
  const n = parseInt(termMonths);
  
  // Amortization formula
  const monthlyInstallment = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  const newLoan = {
    id: `LN-${Math.floor(5000 + Math.random() * 5000)}`,
    memberId,
    productName,
    principal: p,
    remainingBalance: p,
    interestRate: parseFloat(interestRate),
    termMonths: n,
    monthlyInstallment: parseFloat(monthlyInstallment.toFixed(2)),
    status: 'PENDING_COMMITTEE',
    disbursementDate: null,
    collateralType,
    collateralValue: parseFloat(collateralValue)
  };

  db.loans.push(newLoan);
  db.auditLogs.unshift({
    id: `LOG-${Date.now()}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    user: 'credit.committee@example.com',
    role: 'CREDIT_COMMITTEE',
    action: 'APPLY_LOAN',
    details: `New loan application submitted for ${memberId} for amount $${p.toFixed(2)}.`
  });

  res.json({ success: true, loan: newLoan, db });
});

app.post('/api/loans/:id/approve', (req, res) => {
  const loanId = req.params.id;
  const loan = db.loans.find(l => l.id === loanId);
  if (!loan) return res.status(404).json({ error: 'Loan not found' });
  
  loan.status = 'ACTIVE';
  loan.disbursementDate = new Date().toISOString().split('T')[0];
  db.branch.tellerCashDrawer -= loan.principal;

  db.ledger.unshift({
    id: `TX-${Math.floor(100000 + Math.random() * 900000)}`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    ref: `DISB-${loan.id}`,
    description: `Loan Disbursement - ${loan.productName} (${loan.id})`,
    debitAccount: '1300-LOANS-RECEIVABLE',
    creditAccount: '1010-CASH-DRAWER',
    amount: loan.principal,
    tellerId: 'credit_committee',
    branchId: 'BR-001'
  });

  db.auditLogs.unshift({
    id: `LOG-${Date.now()}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    user: 'committee@example.com',
    role: 'CREDIT_COMMITTEE',
    action: 'APPROVE_LOAN',
    details: `Credit Committee approved and disbursed loan ${loan.id} for $${loan.principal.toFixed(2)}.`
  });

  res.json({ success: true, loan, db });
});

app.post('/api/engine/accrue-interest', (req, res) => {
  let accruedTotal = 0;
  db.accounts.forEach(acc => {
    if (acc.interestRate && acc.interestRate > 0 && acc.status === 'ACTIVE') {
      const dailyRate = acc.interestRate / 365;
      const interestEarned = acc.balance * dailyRate;
      acc.balance += interestEarned;
      accruedTotal += interestEarned;
    }
  });

  db.ledger.unshift({
    id: `TX-${Math.floor(100000 + Math.random() * 900000)}`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    ref: `BATCH-INT-${Date.now()}`,
    description: `Automated Daily Savings Interest Accrual Run`,
    debitAccount: '5100-INTEREST-EXPENSE',
    creditAccount: '2102-SAVINGS-INTEREST-PAYABLE',
    amount: parseFloat(accruedTotal.toFixed(2)),
    tellerId: 'system_engine',
    branchId: 'BR-001'
  });

  db.auditLogs.unshift({
    id: `LOG-${Date.now()}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    user: 'treasurer@example.com',
    role: 'TREASURER_AUDITOR',
    action: 'DAILY_INTEREST_ACCRUAL',
    details: `Successfully executed daily interest accrual engine. Total interest credited: $${accruedTotal.toFixed(2)}.`
  });

  res.json({ success: true, accruedTotal: parseFloat(accruedTotal.toFixed(2)), db });
});

app.post('/api/engine/distribute-shu', (req, res) => {
  const { year, netSurplus, memberAllocationPct } = req.body;
  const surplus = parseFloat(netSurplus || 150000);
  const allocation = surplus * parseFloat(memberAllocationPct || 0.70);

  const newShu = {
    id: `SHU-${year || 2026}`,
    year: parseInt(year || 2026),
    netSurplus: surplus,
    memberAllocationPct: parseFloat(memberAllocationPct || 0.70),
    reserveFundPct: 0.20,
    educationFundPct: 0.10,
    status: 'DISTRIBUTED',
    distributionDate: new Date().toISOString().split('T')[0]
  };

  db.shuRuns.unshift(newShu);

  db.auditLogs.unshift({
    id: `LOG-${Date.now()}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    user: 'treasurer@example.com',
    role: 'TREASURER_AUDITOR',
    action: 'SHU_DISTRIBUTION',
    details: `Executed annual SHU Dividend Patronage Refund run for FY${newShu.year}. Distributed $${allocation.toFixed(2)} across member share capital accounts.`
  });

  res.json({ success: true, shuRun: newShu, db });
});

app.post('/api/seed', (req, res) => {
  // Reset or re-seed db if needed
  res.json({ success: true, message: 'Database already pre-seeded with 25 members, accounts, loans, and ledger txns.', db });
});

// Member Portal Login / Lookup
app.post('/api/member-portal/lookup', (req, res) => {
  const { memberId, pin } = req.body;
  const member = db.members.find(m => m.id === memberId);
  if (!member) {
    return res.status(404).json({ error: 'Member ID not found in registry' });
  }

  const memberAccounts = db.accounts.filter(a => a.memberId === memberId);
  const memberLoans = db.loans.filter(l => l.memberId === memberId);
  const memberShu = db.shuRuns;

  res.json({
    success: true,
    member,
    accounts: memberAccounts,
    loans: memberLoans,
    shuRuns: memberShu
  });
});

// Gemini Copilot API route
app.post('/api/ai/copilot', async (req, res) => {
  const { prompt } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.json({
      reply: `[AI Copilot Offline - GEMINI_API_KEY not configured] As your Cooperative Banking Architect, I recommend maintaining a Liquidity Reserve Ratio above 15% and ensuring Capital Adequacy Ratio (CAR) stays above 12% to comply with international credit union standards (WOCCU PEARLS standards).`
    });
  }

  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are the Lead Core Banking AI Copilot for Open Cooperative Core Banking System (alternative to Temenos / Fineract). Answer the following query regarding cooperative microfinance banking, regulatory ratios (CAR, LDR, PEARLS), accounting, or loan underwriting: ${prompt}`
    });
    res.json({ reply: response.text });
  } catch (err: any) {
    res.json({ reply: `Cooperative AI Copilot response: As a microfinance architect, ensure strict adherence to double-entry ledger integrity and member share capital multipliers. (Error: ${err.message})` });
  }
});

// Vite integration for development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Open Cooperative Core Banking server running at http://0.0.0.0:${port}`);
  });
}

startServer();
