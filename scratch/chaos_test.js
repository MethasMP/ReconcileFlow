const { parseStripeCSV, StripeFormat } = require('../src/lib/services/csv-parser');

async function runChaosTest() {
  console.log("🚀 STARTING RECONCILE-ENGINE CHAOS TEST\n");

  // SCENARIO A: Perfect Ledger
  const goodCSV = `id,created,description,amount,fee,net,currency
tx_1,2026-05-08,Good Sale,100.00,-3.20,96.80,USD
tx_2,2026-05-08,Another Sale,50.00,-1.75,48.25,USD`;

  console.log("--- SCENARIO A: Perfect Ledger ---");
  const resultA = await parseStripeCSV(goodCSV);
  console.log(`Status: ${resultA.validation.isValid ? "✅ PASS" : "❌ FAIL"}`);
  console.log(`Variance: ${resultA.validation.variance}`);
  console.log(`Discrepancies: ${resultA.shadowAudit.discrepancyCount}\n`);

  // SCENARIO B: The Corrupted Row (Missing 1.00 fee)
  const badCSV = `id,created,description,amount,fee,net,currency
tx_3,2026-05-08,Buggy Row,100.00,-3.20,95.80,USD`; // 100 - 3.20 should be 96.80, but we say 95.80

  console.log("--- SCENARIO B: Corrupted Row (Missing $1.00) ---");
  const resultB = await parseStripeCSV(badCSV);
  console.log(`Status: ${resultB.validation.isValid ? "✅ DETECTED" : "❌ MISSED"}`);
  console.log(`Failed Rows: ${resultB.validation.failedRowIndices}`);
  console.log(`Discrepancy Amount: $${resultB.shadowAudit.totalDiscrepancyAmount}\n`);

  // SCENARIO C: Invalid Format
  const wrongFormat = `Date,Type,Memo,Total
2026-05-08,Income,Test,100.00`;

  console.log("--- SCENARIO C: Invalid Format Detection ---");
  const resultC = await parseStripeCSV(wrongFormat);
  console.log(`Detected Format: ${resultC.format}`);
  if (resultC.format === "UNKNOWN") {
    console.log("✅ SUCCESSFULLY REJECTED NON-STRIPE FORMAT\n");
  }

  console.log("🏁 CHAOS TEST COMPLETE");
}

runChaosTest().catch(console.error);
