import { z } from "zod";

/**
 * Reconciliation Data Contracts
 */

// 1. [Top Bun] Schema - What we expect from the CSV/Input
export const TransactionSchema = z.object({
  date: z.string().describe("ISO Date of the transaction"),
  description: z.string().min(1),
  amount: z.string().transform((val) => parseFloat(val)),
  reference: z.string().optional(),
});

// 2. [Bottom Bun] Schema - What we expect from the AI Analysis
export const ReconciliationAnalysisSchema = z.object({
  isMatch: z.boolean(),
  confidence: z.number().min(0).max(1),
  reasoning: z.string(),
  suggestedCategory: z.string().optional(),
});

export type Transaction = z.infer<typeof TransactionSchema>;
export type ReconciliationAnalysis = z.infer<typeof ReconciliationAnalysisSchema>;
