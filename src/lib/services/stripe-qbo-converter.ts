import Papa from "papaparse";
import { TransactionRow } from "@/lib/services/csv-parser";

/**
 * Standard QuickBooks Date Format: MM/DD/YYYY
 * Avoiding local timezone drift by parsing manually or using UTC
 */
function normalizeDate(stripeDate: string): string {
  // Try to parse YYYY-MM-DD from the start
  const match = stripeDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const [_, y, m, d] = match;
    return `${m}/${d}/${y}`;
  }
  
  const date = new Date(stripeDate);
  if (isNaN(date.getTime())) return stripeDate;
  
  // Use UTC methods to avoid local timezone shifts
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  const y = date.getUTCFullYear();
  return `${m}/${d}/${y}`;
}

/**
 * Amount formatting logic
 * Ensures refunds and fees are represented with correct polarity for QBO
 */
function normalizeAmount(amount: number, type: string): string {
  const t = type.toLowerCase();
  let finalAmount = amount;
  
  // Expenses/Fees/Refunds should be negative in a Bank Feed style import
  if (t === "refund" || t === "dispute" || t === "adjustment" || t === "fee") {
    finalAmount = -Math.abs(amount);
  } else {
    finalAmount = Math.abs(amount);
  }
  
  // Return as string with 2 decimal places to prevent floating point issues in CSV
  return finalAmount.toFixed(2);
}

/**
 * Main Transformation Engine logic
 */
export const convertStripeToQbo = (transactions: TransactionRow[]): string => {
  const qboRows: any[] = [];

  for (const row of transactions) {
    const type = row.status?.toLowerCase() || "charge";

    // ENTRY 1: The Sale (Gross)
    qboRows.push({
      "Date": normalizeDate(row.created),
      "Description": `${row.customerName || "Stripe Customer"} - ${row.description} [ID: ${row.id}]`,
      "Amount": normalizeAmount(row.amount, type),
    });

    // ENTRY 2: The Stripe Fee (Separate row)
    if (row.fee !== 0) {
      qboRows.push({
        "Date": normalizeDate(row.created),
        "Description": `Stripe Processing Fee for [ID: ${row.id}]`,
        "Amount": normalizeAmount(row.fee, "fee"),
      });
    }
  }

  return Papa.unparse(qboRows);
};
