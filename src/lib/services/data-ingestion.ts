import { prisma } from "@/lib/prisma";
import { parseInvoiceCSV, NormalizedInvoice } from "./csv-parser";
import { calculateRiskScore } from "./scoring";

/**
 * Orchestrator for CSV ingestion - ReconcileFlow Professional Version
 * Handles transactions, mapping, and detailed status reporting.
 */
export const ingestInvoicesFromCSV = async (csvString: string, orgId?: string) => {
  // 1. Parse CSV
  const { data, errors } = await parseInvoiceCSV(csvString);
  
  if (data.length === 0 && errors.length > 0) {
    throw new Error(`Failed to parse CSV: ${errors[0].error}`);
  }

  // 2. Ensure Org exists
  let targetOrgId = orgId;
  if (!targetOrgId) {
    const defaultOrg = await prisma.organization.upsert({
      where: { id: "00000000-0000-0000-0000-000000000000" },
      update: {},
      create: {
        id: "00000000-0000-0000-0000-000000000000",
        name: "Default Organization",
      },
    });
    targetOrgId = defaultOrg.id;
  }

  const results = {
    processed: 0,
    created: 0,
    updated: 0,
    errors: 0,
    skipped: 0,
  };

  // 3. Process in batches or transaction for speed and integrity
  // For MVP we process sequentially but inside a transaction if we want atomicity.
  // However, for large CSVs, we should use a transaction per N rows or a single one.
  
  await prisma.$transaction(async (tx) => {
    for (const inv of data) {
      try {
        // Skip rows that aren't charges or payouts (e.g. metadata or headers)
        if (!inv.invoiceNo || inv.amount === 0) {
          results.skipped++;
          continue;
        }

        // Find or create customer
        const customer = await tx.customer.upsert({
          where: { 
            orgId_name: { 
              orgId: targetOrgId!, 
              name: inv.customerName 
            } 
          },
          update: {},
          create: {
            orgId: targetOrgId!,
            name: inv.customerName,
          },
        });

        // Calculate initial risk score (Heuristic for ReconcileFlow)
        const risk = calculateRiskScore(inv, customer.avgDelayDays);

        // Upsert Invoice / Transaction
        const existing = await tx.invoice.findUnique({
          where: {
            orgId_invoiceNo: {
              orgId: targetOrgId!,
              invoiceNo: inv.invoiceNo,
            }
          }
        });

        const invoiceData = {
          orgId: targetOrgId!,
          customerId: customer.id,
          invoiceNo: inv.invoiceNo,
          amount: inv.amount,
          fee: inv.fee,
          net: inv.net,
          currency: inv.currency,
          outstanding: inv.outstanding,
          issueDate: inv.issueDate,
          dueDate: inv.dueDate,
          paidDate: inv.paidDate,
          status: inv.status,
          type: inv.status === "refunded" ? "refund" : (inv.amount < 0 ? "payout" : "charge"),
          riskScore: risk.score,
          predictedDelayDays: risk.predictedDelayDays,
        };

        if (existing) {
          await tx.invoice.update({
            where: { id: existing.id },
            data: invoiceData,
          });
          results.updated++;
        } else {
          const newInvoice = await tx.invoice.create({
            data: invoiceData,
          });

          // Save Prediction Score
          await tx.predictionScore.create({
            data: {
              orgId: targetOrgId!,
              invoiceId: newInvoice.id,
              riskScore: risk.score,
              expectedDelayDays: risk.predictedDelayDays,
              modelVersion: "v1-reconcile-flow",
              reasonCodes: risk.reasonCodes,
            }
          });
          results.created++;
        }

        results.processed++;
      } catch (e) {
        console.error(`Error processing transaction ${inv.invoiceNo}:`, e);
        results.errors++;
      }
    }
  }, {
    timeout: 30000, // 30s timeout for the transaction
  });

  return { ...results, parseErrors: errors };
};
