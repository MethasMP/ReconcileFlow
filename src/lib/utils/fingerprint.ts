import crypto from "crypto";

export interface TransactionRow {
  id: string;
  created: string;
  amount: number;
  currency: string;
}

/**
 * Generates a unique fingerprint for a transaction to prevent duplicates.
 * Based on ID, Date, Amount, and Currency.
 */
export function generateFingerprint(row: TransactionRow, userId: string): string {
  const data = `${userId}-${row.id}-${row.created}-${row.amount}-${row.currency}`;
  return crypto.createHash("md5").update(data).digest("hex");
}
