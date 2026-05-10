// Diagnostic Script - Self-Contained Logic
const StripeFormat = {
  TRANSACTIONS: "transactions",
  PAYOUTS: "payouts",
  BALANCE: "balance",
  REFUNDS: "refunds",
  UNKNOWN: "unknown"
};

const detectStripeFormat = (headers, firstRow) => {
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

const validateHeaders = (csvString) => {
  const csvLower = csvString.toLowerCase();
  const hasRequired = (csvLower.includes("gross") || csvLower.includes("amount")) && 
                      csvLower.includes("fee") && 
                      csvLower.includes("net");
  return hasRequired;
};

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
    name: "Stripe EU/Global Format",
    headers: ["id", "Description", "Created", "Amount", "Fee", "Net", "Currency"],
    expected: StripeFormat.TRANSACTIONS
  },
  {
    name: "Quoted Headers (Excel style)",
    headers: ["\"id\"", "\"amount\"", "\"fee\"", "\"net\"", "\"created\""],
    expected: StripeFormat.TRANSACTIONS
  }
];

console.log("--- STARTING DIAGNOSTIC AUDIT ---");

testCases.forEach(tc => {
  const result = detectStripeFormat(tc.headers, {});
  const headersStr = tc.headers.join(",");
  const valResult = validateHeaders(headersStr);
  
  console.log(`[${tc.name}]`);
  console.log(`  - Detect Format: ${result} | ${result === tc.expected ? "✅" : "❌"}`);
  console.log(`  - Header Valid: ${valResult ? "✅" : "❌"}`);
});
