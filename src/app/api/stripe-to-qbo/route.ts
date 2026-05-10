import { NextRequest, NextResponse } from "next/server";
import { convertStripeToQbo } from "@/lib/services/stripe-qbo-converter";
import { createClient } from "@/lib/supabase/server";
import { parseStripeCSV } from "@/lib/services/csv-parser";
import { prisma } from "@/lib/prisma";
import { generateFingerprint } from "@/lib/utils/fingerprint";
import { ApiUtils } from "@/lib/utils/api-response";
import Papa from "papaparse";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return ApiUtils.unauthorized();
  }

  // 1. Ensure user exists in Prisma
  const userEmail = user.email || `${user.id}@reconcileflow.local`;
  const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || "User";

  try {
    await prisma.user.upsert({
      where: { id: user.id },
      update: { email: userEmail, updatedAt: new Date() },
      create: {
        id: user.id,
        email: userEmail,
        name: userName,
        conversionsLimit: 20,
      }
    });

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return ApiUtils.badRequest("No file provided");
    }

    const csvString = await file.text();
    const parsed = await parseStripeCSV(csvString);

    if (parsed.data.length === 0) {
      return ApiUtils.validationError("No transactions found in file");
    }

    const transactions = parsed.data;
    const validation = parsed.validation;

    // 2. Dynamic Template Validator (More robust check)
    const csvLower = csvString.toLowerCase();
    const possibleHeaders = ["gross", "amount", "fee", "net", "transaction id", "created"];
    const foundHeaders = possibleHeaders.filter(h => csvLower.includes(h));
    
    // We strictly need at least Amount/Gross and Fee/Net context to be useful for QBO
    const hasRequired = (csvLower.includes("gross") || csvLower.includes("amount")) && 
                        csvLower.includes("fee") && 
                        csvLower.includes("net");
    
    if (!hasRequired) {
      return ApiUtils.validationError(
        "Invalid CSV Structure", 
        { 
          detail: `This CSV is missing required financial columns. Expected: Gross/Amount, Fee, and Net. Found indicators for: ${foundHeaders.join(", ")}`,
          detectedFormat: parsed.format
        }
      );
    }

    // 3. Save to Database (Stateful History)
    const fingerprints = transactions.map(tx => generateFingerprint(tx, user.id));
    const conversion = await prisma.conversion.create({
      data: {
        userId: user.id,
        originalName: file.name,
        fileSize: file.size,
        fileType: file.type,
        s3Key: `uploads/${user.id}/${Date.now()}_${file.name}`, 
        stripeFormat: parsed.format as any,
        rowCount: transactions.length,
        totalAmount: validation.totalGross,
        totalFees: Math.abs(validation.totalFees),
        currency: transactions[0]?.currency || "USD",
        status: "COMPLETED",
        fingerprints: fingerprints,
      }
    });

    // 4. Convert to QBO CSV
    const qboCsv = convertStripeToQbo(transactions);

    // 5. Generate Preview Rows from the ACTUAL converted CSV
    const qboParsed = Papa.parse(qboCsv, { header: true });
    const previewRows = qboParsed.data.slice(0, 10).map((row: any) => ({
      date: row.Date,
      description: row.Description,
      amount: parseFloat(row.Amount) || 0
    }));

    return NextResponse.json({
      conversionId: conversion.id,
      summary: {
        rowCount: transactions.length,
        totalGross: validation.totalGross,
        totalFees: Math.abs(validation.totalFees),
        totalNet: validation.totalGross - Math.abs(validation.totalFees),
        currency: transactions[0]?.currency || "USD",
        isBalanceValid: validation.isValid,
        discrepancyCount: parsed.shadowAudit.discrepancyCount,
        discrepancyAmount: parsed.shadowAudit.totalDiscrepancyAmount,
        failedRows: validation.failedRowIndices.slice(0, 10).join(","),
        errorCount: parsed.errors.length,
      },
      errors: parsed.errors, // Include detailed errors for the UI to display
      previewRows: previewRows,
      detectedColumns: Object.keys(transactions[0] || {}),
      csvContent: qboCsv
    });

  } catch (error: any) {
    return ApiUtils.error("Failed to convert file", "CONVERSION_FAILED", 500, error.message);
  }
}
