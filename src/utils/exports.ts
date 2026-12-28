import jsPDF from 'jspdf';
import 'jspdf-autotable';
import Papa from 'papaparse';
import confetti from 'canvas-confetti';
import { Member, Account, Loan, LedgerTx, ShuRun } from '../types';

export function exportCsv(filename: string, rows: any[]) {
  const csv = Papa.unparse(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function triggerConfetti() {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
  });
}

export function generateMemberPassbookPdf(member: Member, accounts: Account[], loans: Loan[]) {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.setTextColor(15, 118, 110); // Emerald primary
  doc.text('OPEN COOPERATIVE CREDIT UNION', 14, 20);
  
  doc.setFontSize(11);
  doc.setTextColor(100, 100, 100);
  doc.text('Official Member Passbook & Share Account Statement', 14, 28);

  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`Member ID: ${member.id}`, 14, 40);
  doc.text(`Member Name: ${member.name}`, 14, 46);
  doc.text(`Membership Tier: ${member.tier} | KYC: ${member.kycStatus}`, 14, 52);
  doc.text(`Join Date: ${member.joinDate}`, 14, 58);
  doc.text(`Statement Date: ${new Date().toISOString().split('T')[0]}`, 14, 64);

  // Accounts Table
  const accountRows = accounts.map(a => [a.id, a.name, a.type, `$${a.balance.toFixed(2)}`, a.interestRate ? `${(a.interestRate * 100).toFixed(1)}% p.a.` : 'N/A', a.status]);
  
  (doc as any).autoTable({
    startY: 72,
    head: [['Account ID', 'Product Name', 'Type', 'Balance', 'Interest Rate', 'Status']],
    body: accountRows,
    theme: 'grid',
    headStyles: { fillColor: [15, 118, 110] }
  });

  const finalY = (doc as any).lastAutoTable.finalY + 15;
  doc.setFontSize(12);
  doc.text('Active Loans & Collateral Status', 14, finalY);

  const loanRows = loans.map(l => [l.id, l.productName, `$${l.principal.toFixed(2)}`, `$${l.remainingBalance.toFixed(2)}`, `${(l.interestRate * 100).toFixed(1)}%`, l.status]);

  (doc as any).autoTable({
    startY: finalY + 6,
    head: [['Loan ID', 'Product', 'Principal', 'Balance', 'Rate', 'Status']],
    body: loanRows,
    theme: 'grid',
    headStyles: { fillColor: [30, 41, 59] }
  });

  doc.save(`passbook-${member.id}.pdf`);
}

export function generateTellerReceiptPdf(tx: LedgerTx, memberName?: string) {
  const doc = new jsPDF({ format: [80, 140] });
  doc.setFontSize(12);
  doc.setTextColor(15, 118, 110);
  doc.text('COOP-CORE TELLER RECEIPT', 10, 12);

  doc.setFontSize(8);
  doc.setTextColor(50, 50, 50);
  doc.text(`Branch: Main HQ BR-001`, 10, 18);
  doc.text(`Date: ${tx.date}`, 10, 23);
  doc.text(`Ref: ${tx.ref}`, 10, 28);
  doc.text(`Teller: ${tx.tellerId}`, 10, 33);

  doc.line(10, 38, 70, 38);

  doc.text(`Description:`, 10, 44);
  doc.text(`${tx.description}`, 10, 50, { maxWidth: 60 });

  doc.text(`Debit Account: ${tx.debitAccount}`, 10, 68);
  doc.text(`Credit Account: ${tx.creditAccount}`, 10, 74);

  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text(`Amount: $${tx.amount.toFixed(2)}`, 10, 88);

  doc.setFontSize(8);
  doc.text('Thank you for banking with your Cooperative!', 10, 110, { maxWidth: 60 });
  doc.text('Authorized Immutable Core Ledger Transaction', 10, 120, { maxWidth: 60 });

  doc.save(`receipt-${tx.ref}.pdf`);
}

export function generateShuCertificatePdf(member: Member, shuRun: ShuRun, shareBalance: number) {
  const doc = new jsPDF('landscape');
  doc.setFontSize(24);
  doc.setTextColor(15, 118, 110);
  doc.text('CERTIFICATE OF COOPERATIVE SURPLUS / SHU DIVIDEND', 140, 30, { align: 'center' });

  doc.setFontSize(14);
  doc.setTextColor(100, 100, 100);
  doc.text(`Fiscal Year ${shuRun.year} Patronage Refund & Share Capital Dividend`, 140, 42, { align: 'center' });

  doc.setFontSize(12);
  doc.setTextColor(30, 30, 30);
  doc.text('This is proudly presented to:', 140, 65, { align: 'center' });

  doc.setFontSize(22);
  doc.setTextColor(15, 118, 110);
  doc.text(member.name, 140, 82, { align: 'center' });

  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  doc.text(`Member ID: ${member.id} | Tier: ${member.tier}`, 140, 94, { align: 'center' });

  const estimatedDividend = (shareBalance * 0.125).toFixed(2);
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text(`Allocated SHU Dividend Amount: $${estimatedDividend}`, 140, 120, { align: 'center' });

  doc.setFontSize(10);
  doc.text(`Based on your share capital contributions and active transaction volume for FY${shuRun.year}.`, 140, 132, { align: 'center' });

  doc.text('_____________________________', 50, 175);
  doc.text('Chief Financial Officer', 50, 182);

  doc.text('_____________________________', 200, 175);
  doc.text('Cooperative Board Chairman', 200, 182);

  doc.save(`shu-certificate-${member.id}-${shuRun.year}.pdf`);
}
