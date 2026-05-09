import Papa from "papaparse";
import { TransactionRow } from "@/lib/services/csv-parser";

/**
 * Standard QuickBooks Date Format: MM/DD/YYYY
 */
function normalizeDate(stripeDate: string): string {
  const date = new Date(stripeDate);
  if (isNaN(date.getTime())) return stripeDate;
  // Format: MM/DD/YYYY
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const y = date.getFullYear();
  return `${m}/${d}/${y}`;
}

/**
 * Amount formatting as defined in DESIGN.md Step 3
 * Ensures refunds and fees are represented with correct polarity for QBO
 */
function normalizeAmount(amount: number, type: string): number {
  const t = type.toLowerCase();
  // Expenses/Fees/Refunds should be negative in a Bank Feed style import
  if (t === "refund" || t === "dispute" || t === "adjustment" || t === "fee") {
    return -Math.abs(amount);
  }
  return Math.abs(amount);
}

/**
 * Main Transformation Engine logic
 * Optimized for QuickBooks Online "3-Column" Banking Import
 * 1. Date
 * 2. Description
 * 3. Amount
 */
export const convertStripeToQbo = (transactions: TransactionRow[]): string => {
  const qboRows: any[] = [];

  for (const row of transactions) {
    const type = row.status?.toLowerCase() || "charge";

    // ENTRY 1: The Sale (Gross)
    // QuickBooks expects 'Date', 'Description', 'Amount'
    qboRows.push({
      "Date": normalizeDate(row.created),
      "Description": `${row.customerName || "Stripe Customer"} - ${row.description} [ID: ${row.id}]`,
      "Amount": normalizeAmount(row.amount, type),
    });

    // ENTRY 2: The Stripe Fee (Separate row for clean reconciliation)
    if (row.fee !== 0) {
      qboRows.push({
        "Date": normalizeDate(row.created),
        "Description": `Stripe Processing Fee for [ID: ${row.id}]`,
        "Amount": normalizeAmount(row.fee, "fee"),
      });
    }
  }

  // Generate clean CSV without extra metadata that might confuse QBO
  return Papa.unparse(qboRows);
};
