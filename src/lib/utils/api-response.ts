import { NextResponse } from "next/server";

export type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
    requestId?: string;
  };
};

export class ApiUtils {
  static success<T>(data: T, status = 200, headers?: Record<string, string>) {
    return NextResponse.json(
      {
        success: true,
        data,
      },
      { status, headers }
    );
  }

  static error(
    message: string,
    code = "INTERNAL_ERROR",
    status = 500,
    details?: any
  ) {
    const requestId = crypto.randomUUID();
    
    // Log error internally with requestId for support tracing
    console.error(`[API ERROR] ${requestId}: ${message}`, details);

    return NextResponse.json(
      {
        success: false,
        error: {
          code,
          message,
          details: process.env.NODE_ENV === "development" ? details : undefined,
          requestId,
        },
      } as ApiResponse,
      { status }
    );
  }

  static unauthorized(message = "Unauthorized") {
    return this.error(message, "UNAUTHORIZED", 401);
  }

  static badRequest(message: string, details?: any) {
    return this.error(message, "BAD_REQUEST", 400, details);
  }

  static validationError(message: string, details?: any) {
    return this.error(message, "VALIDATION_ERROR", 422, details);
  }

  static notFound(message = "Resource not found") {
    return this.error(message, "NOT_FOUND", 404);
  }
}
