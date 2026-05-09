import { describe, it, expect } from "vitest";
import { convertStripeToQbo } from "./stripe-qbo-converter";
import { TransactionRow } from "./csv-parser";
import Papa from "papaparse";

describe("Stripe to QBO Converter (Precision Audit)", () => {
  const mockTransactions: TransactionRow[] = [
    {
      id: "ch_123",
      created: "2024-05-08 10:00:00",
      description: "Service Payment",
      amount: 100.00,
      fee: 3.20,
      net: 96.80,
      currency: "USD",
      status: "Paid",
      customerName: "John Doe"
    }
  ];

  it("should split one transaction into two rows (Sale & Fee)", () => {
    const csv = convertStripeToQbo(mockTransactions);
    const parsed = Papa.parse(csv, { header: true });
    
    // Header should have exactly 3 columns
    expect(Object.keys(parsed.data[0] as any)).toEqual(["Date", "Description", "Amount"]);
    
    // Should have 2 entries (Sale + Fee)
    expect(parsed.data.length).toBe(2);
  });

  it("should format dates as MM/DD/YYYY", () => {
    const csv = convertStripeToQbo(mockTransactions);
    const parsed = Papa.parse(csv, { header: true });
    const row = parsed.data[0] as any;
    
    // 2024-05-08 should become 05/08/2024
    expect(row.Date).toBe("05/08/2024");
  });

  it("should correctly assign polarity (Fees must be negative)", () => {
    const csv = convertStripeToQbo(mockTransactions);
    const parsed = Papa.parse(csv, { header: true });
    
    const saleRow = parsed.data[0] as any;
    const feeRow = parsed.data[1] as any;

    expect(parseFloat(saleRow.Amount)).toBe(100.00);
    expect(parseFloat(feeRow.Amount)).toBe(-3.20);
  });

  it("should handle zero fees by NOT creating a second row", () => {
    const noFeeTransaction: TransactionRow[] = [{
      ...mockTransactions[0],
      fee: 0,
      net: 100
    }];
    const csv = convertStripeToQbo(noFeeTransaction);
    const parsed = Papa.parse(csv, { header: true });
    
    expect(parsed.data.length).toBe(1);
  });
});
