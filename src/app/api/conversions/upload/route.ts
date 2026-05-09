import { NextRequest, NextResponse } from "next/server";
import { parseStripeCSV } from "@/lib/services/csv-parser";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const csvString = await file.text();
    const { data, format, rowCount, errors } = await parseStripeCSV(csvString);

    if (errors.length > 0 && data.length === 0) {
      return NextResponse.json({ error: "Invalid CSV format", details: errors }, { status: 422 });
    }

    // Create a conversion record in the database as per DESIGN.md
    const conversion = await prisma.conversion.create({
      data: {
        userId: user.id,
        originalName: file.name,
        fileSize: file.size,
        fileType: file.type,
        s3Key: `uploads/${user.id}/${Date.now()}-${file.name}`,
        stripeFormat: format,
        rowCount: rowCount,
        totalAmount: data.reduce((acc, row) => acc + row.amount, 0),
        totalFees: data.reduce((acc, row) => acc + Math.abs(row.fee), 0),
        currency: data[0]?.currency || "USD",
        status: "PENDING",
      },
    });

    // Return the response exactly as specified in DESIGN.md (line 666)
    return NextResponse.json({
      conversionId: conversion.id,
      preview: data.slice(0, 5), // Show first 5 rows for preview
      detectedFormat: format,
      rowCount: rowCount,
    });

  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
