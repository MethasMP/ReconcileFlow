import { NormalizedInvoice } from "./csv-parser";

export interface RiskScore {
  score: number; // 0-100
  predictedDelayDays: number;
  reasonCodes: string[];
}

export const calculateRiskScore = (invoice: NormalizedInvoice, historicalDelayAvg: number = 0): RiskScore => {
  let score = 0;
  const reasonCodes: string[] = [];

  // 1. Historical Delay
  if (historicalDelayAvg > 0) {
    score += Math.min(historicalDelayAvg * 2, 40);
    if (historicalDelayAvg > 7) reasonCodes.push("HISTORICAL_LATE_PAYER");
  }

  // 2. Amount Threshold
  if (invoice.amount > 100000) {
    score += 15;
    reasonCodes.push("HIGH_VALUE_INVOICE");
  }

  // 3. Nearing Due Date
  const today = new Date();
  const daysToDue = Math.ceil((invoice.dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysToDue <= 0) {
    score += 30;
    reasonCodes.push("OVERDUE");
  } else if (daysToDue <= 3) {
    score += 10;
    reasonCodes.push("NEARING_DUE_DATE");
  }

  // 4. Status Check
  if (invoice.status.toLowerCase() === "partial") {
    score += 10;
    reasonCodes.push("PARTIAL_PAYMENT_PATTERN");
  }

  return {
    score: Math.min(score, 100),
    predictedDelayDays: Math.ceil(historicalDelayAvg),
    reasonCodes,
  };
};
