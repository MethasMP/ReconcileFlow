import { detectStripeFormat, StripeFormat } from "./src/lib/services/csv-parser";

const testCases = [
  {
    name: "Standard Stripe Transactions",
    headers: ["id", "Description", "Created (UTC)", "Amount", "Fee", "Net"],
    expected: StripeFormat.TRANSACTIONS
  },
  {
    name: "Older Stripe Format",
    headers: ["Transaction ID", "Date", "Gross", "Fee", "Net"],
    expected: StripeFormat.TRANSACTIONS
  },
  {
    name: "Quoted Headers (Common in Excel)",
    headers: ["\"id\"", "\"amount\"", "\"created\""],
    expected: StripeFormat.TRANSACTIONS
  }
];

console.log("--- STARTING DIAGNOSTIC AUDIT ---");

testCases.forEach(tc => {
  const result = detectStripeFormat(tc.headers, {});
  console.log(`[${tc.name}] -> Result: ${result} | ${result === tc.expected ? "✅ PASS" : "❌ FAIL"}`);
});

console.log("--- AUDITING HEADER VALIDATION LOGIC ---");

// Check the logic used in route.ts
const validateHeaders = (csvString: string) => {
  const csvLower = csvString.toLowerCase();
  const hasRequired = (csvLower.includes("gross") || csvLower.includes("amount")) && 
                      csvLower.includes("fee") && 
                      csvLower.includes("net");
  return hasRequired;
};

const testCSV = "id,Amount,fee,net\nch_123,100,2.9,97.1";
console.log(`Header Validation Test: ${validateHeaders(testCSV) ? "✅ PASS" : "❌ FAIL"}`);
