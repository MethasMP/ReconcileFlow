import { NextRequest, NextResponse } from "next/server";
import { ingestInvoicesFromCSV } from "@/lib/services/data-ingestion";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const csvString = await file.text();
    const result = await ingestInvoicesFromCSV(csvString);

    return NextResponse.json({
      message: "Ingestion complete",
      result,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
