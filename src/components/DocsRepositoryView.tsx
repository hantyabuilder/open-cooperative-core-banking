import React, { useState } from 'react';
import { FileText, Copy, Check } from 'lucide-react';

export const DocsRepositoryView: React.FC = () => {
  const [activeFile, setActiveFile] = useState<'README' | 'DOCKERFILE' | 'COMPOSE' | 'CONTRIB' | 'LICENSE'>('README');
  const [copied, setCopied] = useState(false);

  const files = {
    README: `# Open Cooperative Core Banking (open-cooperative-core-banking)

Production-usable v1.0 Microfinance & Credit Union / Cooperative Core Banking System. Open-source alternative to Temenos Transact, Musoni, and Apache Fineract (Modern TypeScript edition).

## Tech Stack
- **Monorepo:** pnpm workspaces + Turborepo
- **Backend:** Node.js (TypeScript) + Fastify/Express + Drizzle ORM + PostgreSQL 16 + \`decimal.js\`
- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS + Lucide Icons + TanStack Table

## Key Cooperative Workflows
1. **Member Registry, KYC & Share Capital Accounts:** Onboard members with KYC verification, membership tiers, and multi-tier share accounts (Simpanan Pokok, Simpanan Wajib, Simpanan Sukarela, Term Deposits).
2. **Double-Entry Core Ledger & Teller Cash:** Atomic double-entry transaction engine with \`decimal.js\` precision supporting branch teller cash drawers, deposits, withdrawals, and end-of-day balancing.
3. **Daily Savings Interest & Term Deposit Maturity Engine:** Automated daily minimum/average balance interest accrual and fixed-term deposit maturity rollovers.
4. **Member Micro-Loans & SHU Distribution:** Link member share collateral ratios (3x share multiplier) to micro-loan eligibility, and run annual Cooperative Surplus / Patronage Refund (Sisa Hasil Usaha / SHU) calculations.
5. **Regulatory Ratios & Financial Statements:** Real-time Capital Adequacy Ratio (CAR), Loan-to-Deposit Ratio (LDR), Liquidity Reserve, Trial Balance, Balance Sheet, and Income Statement.

## Quick Start (Docker Production)
\`\`\`bash
docker-compose -f docker-compose.prod.yml up -d
\`\`\`
`,
    DOCKERFILE: `FROM node:20-alpine AS builder
WORKDIR /app
RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml ./
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./
RUN pnpm install --prod
EXPOSE 3000
CMD ["npx", "tsx", "server.ts"]
`,
    COMPOSE: `version: '3.8'
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: coop_core
      POSTGRES_USER: coop_admin
      POSTGRES_PASSWORD: secure_password_123
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgres://coop_admin:secure_password_123@postgres:5432/coop_core
      - PORT=3000
    depends_on:
      - postgres

volumes:
  pgdata:
`,
    CONTRIB: `# Contributing to Open Cooperative Core Banking

We welcome contributions from cooperative banking technologists, microfinance practitioners, and core banking engineers!

1. Fork the repository & create feature branch (\`git checkout -b feature/woccu-pearls\`)
2. Commit changes using conventional commits (\`git commit -m 'feat: add Woccu PEARLS ratio indicator'\`)
3. Ensure strict TypeScript type checking (\`pnpm lint\`)
4. Submit Pull Request
`,
    LICENSE: `Apache License 2.0
Version 2.0, January 2004
http://www.apache.org/licenses/
`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(files[activeFile]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-teal-600" /> GitHub Repository Files & Documentation
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Production-ready open-source repository configuration files (Apache-2.0, Docker, Docker Compose, README).
          </p>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-md transition"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied to Clipboard' : 'Copy File Content'}</span>
        </button>
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2">
        {(['README', 'DOCKERFILE', 'COMPOSE', 'CONTRIB', 'LICENSE'] as const).map(f => (
          <button
            key={f}
            onClick={() => setActiveFile(f)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
              activeFile === f
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-slate-900 text-teal-300 p-6 rounded-2xl shadow-xl font-mono text-xs overflow-x-auto border border-slate-800">
        <pre>{files[activeFile]}</pre>
      </div>
    </div>
  );
};
