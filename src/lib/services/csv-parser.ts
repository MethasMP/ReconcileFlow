import Papa from "papaparse";
import { z } from "zod";

/**
 * StripeFormat as defined in DESIGN.md (Enum)
 */
export enum StripeFormat {
  TRANSACTIONS = "TRANSACTIONS",
  PAYOUTS = "PAYOUTS",
  BALANCE = "BALANCE",
  REFUNDS = "REFUNDS",
  UNKNOWN = "UNKNOWN",
}

/**
 * TransactionRow as defined in DESIGN.md
 */
export const TransactionRowSchema = z.object({
  id: z.string(),
  created: z.string(),
  description: z.string().default("Stripe Transaction"),
  amount: z.number(),      // Gross amount
  fee: z.number(),         // Stripe fee (usually negative in balance exports)
  net: z.number(),         // Net amount
  currency: z.string().default("USD"),
  status: z.string().default("succeeded"),
  customerName: z.string().optional(),
});

export type TransactionRow = z.infer<typeof TransactionRowSchema>;

/**
 * Detect Stripe CSV Format based on DESIGN.md Step 2 logic
 */
export const detectStripeFormat = (headers: string[], firstRow: Record<string, string>): StripeFormat => {
  if (headers.includes("arrival_date")) return StripeFormat.PAYOUTS;
  if (headers.includes("reporting_category")) return StripeFormat.BALANCE;
  
  const idValue = firstRow["id"] || firstRow["Transaction ID"] || "";
  if (idValue.startsWith("pi_") || idValue.startsWith("ch_")) return StripeFormat.TRANSACTIONS;
  
  if (headers.includes("object") && firstRow["object"] === "refund") return StripeFormat.REFUNDS;
  
  return StripeFormat.UNKNOWN;
};

/**
 * Stripe to QBO column mapping defined in DESIGN.md Step 3
 */
const STRIPE_MAPPING = {
  id: ["id", "Transaction ID", "ID"],
  created: ["created", "Created (UTC)", "Date"],
  description: ["description", "Description", "Memo"],
  amount: ["amount", "Gross", "Amount"],
  fee: ["fee", "Stripe Fee", "Fee", "Processing Fee"],
  tax: ["tax", "Tax", "Sales Tax", "Total Tax"],
  platform_fee: ["platform_fee", "Platform Fee", "Connect Fee"],
  net: ["net", "Net"],
  currency: ["currency", "Currency"],
  status: ["status", "Status", "Type"],
  customerName: ["customer_name", "Customer Name", "Name"],
};

const getValue = (row: Record<string, string>, keys: string[]): string | undefined => {
  const foundKey = keys.find((key) => row[key] !== undefined);
  return foundKey ? row[foundKey] : undefined;
};

const parseSafeNumber = (val: string | undefined): number => {
  if (!val) return 0;
  const cleaned = val.replace(/[^0-9.-]/g, "");
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
};

interface ValidationResult {
  isValid: boolean;
  totalGross: number;
  totalFees: number;
  totalNet: number;
  expectedNet: number;
  variance: number;
  failedRowIndices: number[]; // Index of rows where Gross + Fees !== Net
}

interface ParseResult {
  data: TransactionRow[];
  format: StripeFormat;
  rowCount: number;
  errors: { row: number; error: string }[];
  validation: ValidationResult;
  shadowAudit: {
    discrepancyCount: number;
    totalDiscrepancyAmount: number;
    description: string;
  };
}

/**
 * Main service to parse Stripe CSV as per DESIGN.md specifications
 */
export const parseStripeCSV = (csvString: string): Promise<ParseResult> => {
  return new Promise((resolve, reject) => {
    Papa.parse(csvString, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || [];
        const firstRow = (results.data[0] as Record<string, string>) || {};
        const format = detectStripeFormat(headers, firstRow);
        
        const parsedData: TransactionRow[] = [];
        const parseErrors: { row: number; error: string }[] = [];
        const failedRowIndices: number[] = [];

        let totalGross = 0;
        let totalFees = 0;
        let totalTax = 0;
        let totalPlatformFees = 0;
        let totalNet = 0;
        let totalDiscrepancyAmount = 0;

        (results.data as Record<string, string>[]).forEach((row, index) => {
          try {
            // Scope Check: Only support standard Transactions in MVP v0.1
            if (format !== StripeFormat.TRANSACTIONS && index === 0) {
              parseErrors.push({
                row: 1,
                error: `MVP v0.1 Limitation: Only standard "Transactions" export is supported. Detected: ${format}.`,
              });
            }

            const tax = parseSafeNumber(getValue(row, STRIPE_MAPPING.tax));
            const platformFee = parseSafeNumber(getValue(row, STRIPE_MAPPING.platform_fee));

            const raw = {
              id: getValue(row, STRIPE_MAPPING.id) || `TEMP-${index}`,
              created: getValue(row, STRIPE_MAPPING.created) || new Date().toISOString(),
              description: getValue(row, STRIPE_MAPPING.description) || "Stripe Transaction",
              amount: parseSafeNumber(getValue(row, STRIPE_MAPPING.amount)),
              fee: parseSafeNumber(getValue(row, STRIPE_MAPPING.fee)),
              net: parseSafeNumber(getValue(row, STRIPE_MAPPING.net)),
              currency: (getValue(row, STRIPE_MAPPING.currency) || "USD").toUpperCase(),
              status: getValue(row, STRIPE_MAPPING.status) || "succeeded",
              customerName: getValue(row, STRIPE_MAPPING.customerName),
            };

            // Individual Row Balance Check (Shadow Audit Logic)
            const calculatedNet = raw.amount + raw.fee + tax + platformFee;
            const rowVariance = Math.abs(calculatedNet - raw.net);
            
            if (rowVariance > 0.01) {
              failedRowIndices.push(index + 1);
              totalDiscrepancyAmount += rowVariance;
            }

            const validated = TransactionRowSchema.parse(raw);
            parsedData.push(validated);

            // Accumulate for balance check
            totalGross += validated.amount;
            totalFees += validated.fee;
            totalTax += tax;
            totalPlatformFees += platformFee;
            totalNet += validated.net;
          } catch (error) {
            parseErrors.push({
              row: index + 1,
              error: error instanceof Error ? error.message : "Validation failed",
            });
          }
        });

        // Balance Check Logic: Gross + All Fees = Net
        const expectedNet = totalGross + totalFees + totalTax + totalPlatformFees; 
        const variance = Math.abs(totalNet - expectedNet);
        const isValid = variance < 0.01;

        resolve({ 
          data: parsedData, 
          format, 
          rowCount: parsedData.length,
          errors: parseErrors,
          validation: {
            isValid,
            totalGross,
            totalFees,
            totalNet,
            expectedNet,
            variance,
            failedRowIndices
          },
          shadowAudit: {
            discrepancyCount: failedRowIndices.length,
            totalDiscrepancyAmount,
            description: failedRowIndices.length > 0 
              ? `Found ${failedRowIndices.length} transactions where Gross + Fees do not match Net. Native integrations likely missed these.`
              : "All transactions balanced correctly."
          }
        });
      },
      error: (error: Error) => reject(error),
    });
  });
};
