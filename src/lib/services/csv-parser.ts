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
  const h = headers.map(header => header.toLowerCase());
  
  if (h.includes("arrival_date")) return StripeFormat.PAYOUTS;
  if (h.includes("reporting_category")) return StripeFormat.BALANCE;
  
  // Transactions detection (More flexible)
  const hasId = h.includes("id") || h.includes("transaction id");
  const hasAmount = h.includes("amount") || h.includes("gross");
  const hasCreated = h.includes("created") || h.includes("date");
  
  if (hasId && (hasAmount || hasCreated)) return StripeFormat.TRANSACTIONS;
  
  if (h.includes("object") && firstRow["object"] === "refund") return StripeFormat.REFUNDS;
  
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
  let cleaned = val.trim();
  
  const hasComma = cleaned.includes(",");
  const hasDot = cleaned.includes(".");

  if (hasComma && hasDot) {
    if (cleaned.lastIndexOf(",") > cleaned.lastIndexOf(".")) {
      cleaned = cleaned.replace(/\./g, "").replace(",", ".");
    } else {
      cleaned = cleaned.replace(/,/g, "");
    }
  } else if (hasComma) {
    const parts = cleaned.split(",");
    if (parts[parts.length - 1].length <= 2) {
      cleaned = cleaned.replace(",", ".");
    } else {
      cleaned = cleaned.replace(",", "");
    }
  }
  
  const final = parseFloat(cleaned.replace(/[^0-9.-]/g, ""));
  return isNaN(final) ? 0 : final;
};

interface ValidationResult {
  isValid: boolean;
  totalGross: number;
  totalFees: number;
  totalNet: number;
  expectedNet: number;
  variance: number;
  failedRowIndices: number[];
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
      transformHeader: (header) => header.replace(/["']/g, "").trim(),
      complete: (results) => {
        const headers = results.meta.fields || [];
        const firstRow = (results.data[0] as Record<string, string>) || {};
        
        // Clean row data keys to match transformed headers
        const sanitizedData = (results.data as any[]).map(row => {
          const newRow: any = {};
          Object.keys(row).forEach(key => {
            const cleanKey = key.replace(/["']/g, "").trim();
            newRow[cleanKey] = row[key];
          });
          return newRow;
        });

        const format = detectStripeFormat(headers, sanitizedData[0] || {});
        
        const parsedData: TransactionRow[] = [];
        const parseErrors: { row: number; error: string }[] = [];
        const failedRowIndices: number[] = [];

        let totalGross = 0;
        let totalFees = 0;
        let totalTax = 0;
        let totalPlatformFees = 0;
        let totalNet = 0;
        let totalDiscrepancyAmount = 0;

        sanitizedData.forEach((row, index) => {
          try {
            if (format !== StripeFormat.TRANSACTIONS) {
              if (index === 0) {
                parseErrors.push({
                  row: 1,
                  error: `Unsupported Format: Detected ${format}. Only "Transactions" export is supported.`,
                });
              }
              return; 
            }

            const id = getValue(row, STRIPE_MAPPING.id);
            const created = getValue(row, STRIPE_MAPPING.created);
            
            if (!created) {
              parseErrors.push({
                row: index + 1,
                error: "Critical Error: Transaction date is missing. Reconciliation impossible.",
              });
              return;
            }

            const tax = parseSafeNumber(getValue(row, STRIPE_MAPPING.tax));
            const platformFee = parseSafeNumber(getValue(row, STRIPE_MAPPING.platform_fee));

            const raw = {
              id: id || `TEMP-${index}`,
              created: created,
              description: getValue(row, STRIPE_MAPPING.description) || "Stripe Transaction",
              amount: parseSafeNumber(getValue(row, STRIPE_MAPPING.amount)),
              fee: parseSafeNumber(getValue(row, STRIPE_MAPPING.fee)),
              net: parseSafeNumber(getValue(row, STRIPE_MAPPING.net)),
              currency: (getValue(row, STRIPE_MAPPING.currency) || "USD").toUpperCase(),
              status: getValue(row, STRIPE_MAPPING.status) || "succeeded",
              customerName: getValue(row, STRIPE_MAPPING.customerName),
            };

            const calculatedNet = raw.amount + raw.fee + tax + platformFee;
            const rowVariance = Math.abs(calculatedNet - raw.net);
            
            if (rowVariance > 0.01) {
              failedRowIndices.push(index + 1);
              totalDiscrepancyAmount += rowVariance;
            }

            const validated = TransactionRowSchema.parse(raw);
            parsedData.push(validated);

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
