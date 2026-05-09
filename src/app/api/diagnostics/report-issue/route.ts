import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ApiUtils } from "@/lib/utils/api-response";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    const body = await req.json();
    const { headers, conversionId, error, sampleData } = body;

    const log = await prisma.diagnosticLog.create({
      data: {
        userId: user?.id,
        conversionId,
        headers: headers || [],
        error,
        sampleData,
      }
    });

    return ApiUtils.success({ id: log.id });
  } catch (err: any) {
    console.error("[DIAGNOSTIC_ERROR]", err);
    return ApiUtils.error("FAILED_TO_LOG_DIAGNOSTIC", "Failed to record issue", 500);
  }
}
