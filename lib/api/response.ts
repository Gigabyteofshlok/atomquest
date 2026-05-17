import { NextResponse } from "next/server";

import type {
  ApiErrorResponse,
  ApiSuccessResponse,
  ErrorCode,
} from "@/types/api";

const ERROR_STATUS_MAP: Record<ErrorCode, number> = {
  VALIDATION_ERROR: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  LOCK_VIOLATION: 409,
  WEIGHTAGE_VIOLATION: 422,
  MAX_GOALS_EXCEEDED: 422,
  WINDOW_CLOSED: 422,
  INTERNAL_ERROR: 500,
};

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return "Unexpected error.";
}

export function ok<T>(data: T, status = 200): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json<ApiSuccessResponse<T>>(
    {
      success: true,
      data,
    },
    { status },
  );
}

export function fail(
  code: ErrorCode,
  message: string,
  details?: unknown,
  status?: number,
): NextResponse<ApiErrorResponse> {
  return NextResponse.json<ApiErrorResponse>(
    {
      success: false,
      error: {
        code,
        message,
        details,
      },
    },
    { status: status ?? ERROR_STATUS_MAP[code] },
  );
}

export function fromUnknownError(
  error: unknown,
  fallbackMessage = "Internal server error.",
): NextResponse<ApiErrorResponse> {
  return fail(
    "INTERNAL_ERROR",
    fallbackMessage,
    {
      cause: getErrorMessage(error),
    },
    500,
  );
}
