import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ApiUtils } from "@/lib/utils/api-response";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return ApiUtils.unauthorized();
    }

    // IDOR Protection: Ensure user owns this conversion
    const conversion = await prisma.conversion.findFirst({
      where: { 
        id, 
        userId: user.id 
      },
    });

    if (!conversion) {
      return ApiUtils.notFound("Conversion not found or access denied");
    }

    const body = await req.json();
    if (!body.confirm) {
      return ApiUtils.badRequest("Confirmation required");
    }

    // Update status to PROCESSING
    await prisma.conversion.update({
      where: { id },
      data: { status: "PROCESSING" },
    });

    // Simulate processing completion
    const updatedConversion = await prisma.conversion.update({
      where: { id },
      data: { status: "COMPLETED" },
    });

    return ApiUtils.success({
      downloadUrl: `/api/conversions/${id}/download`,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      fileName: `${conversion.originalName.replace(".csv", "")}_qbo.csv`,
      summary: {
        totalRows: conversion.rowCount,
        totalRevenue: conversion.totalAmount,
        totalFees: conversion.totalFees,
      }
    });

  } catch (error: any) {
    return ApiUtils.error("Process error", "PROCESSING_FAILED", 500, error.message);
  }
}
