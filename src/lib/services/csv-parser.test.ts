import { describe, it, expect } from "vitest";
import { parseStripeCSV } from "./csv-parser";

describe("csv-parser numerical accuracy", () => {
  it("should correctly balance standard transactions", async () => {
    const csv = `id,Created (UTC),Description,Gross,Fee,Net,Currency
tx_1,2024-01-01,Sale,100.00,-2.90,97.10,USD`;
    
    const result = await parseStripeCSV(csv);
    expect(result.validation.isValid).toBe(true);
    expect(result.validation.totalGross).toBe(100);
    expect(result.validation.totalFees).toBe(-2.9);
    expect(result.validation.totalNet).toBe(97.1);
  });

  it("should catch row-level discrepancies (Shadow Audit)", async () => {
    const csv = `id,Created (UTC),Description,Gross,Fee,Net,Currency
tx_bad,2024-01-01,Error Row,100.00,-2.90,95.00,USD`;
    
    const result = await parseStripeCSV(csv);
    expect(result.validation.isValid).toBe(false);
    expect(result.shadowAudit.discrepancyCount).toBe(1);
    expect(result.validation.failedRowIndices).toContain(1);
  });

  it("should handle floating point precision correctly", async () => {
    // 0.1 + 0.2 is notoriously 0.30000000000000004 in JS
    const csv = `id,Created (UTC),Description,Gross,Fee,Net,Currency
tx_precision,2024-01-01,Precision,0.1,0.2,0.3,USD`;
    
    const result = await parseStripeCSV(csv);
    expect(result.validation.isValid).toBe(true);
  });

  it("should correctly balance transactions with Sales Tax and Platform Fees", async () => {
    const csv = `id,Created (UTC),Description,Gross,Fee,Tax,Platform Fee,Net,Currency
tx_complex,2024-01-01,Complex,100.00,-3.00,-7.00,-1.00,89.00,USD`;
    
    const result = await parseStripeCSV(csv);
    expect(result.validation.isValid).toBe(true);
    expect(result.validation.totalGross).toBe(100);
    expect(result.validation.totalNet).toBe(89);
    expect(result.shadowAudit.discrepancyCount).toBe(0);
  });
});
