export type UserRole = "employee" | "manager" | "admin";

export type GoalSheetStatus =
  | "draft"
  | "submitted"
  | "under_review"
  | "rework"
  | "approved"
  | "locked";

export type GoalUomType = "min" | "max" | "timeline" | "zero";

export type Quarter = "Q1" | "Q2" | "Q3" | "Q4";

export type ErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "LOCK_VIOLATION"
  | "WEIGHTAGE_VIOLATION"
  | "MAX_GOALS_EXCEEDED"
  | "WINDOW_CLOSED"
  | "INTERNAL_ERROR";

export interface ApiErrorEnvelope {
  code: ErrorCode;
  message: string;
  details?: unknown;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: ApiErrorEnvelope;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface FieldValidationError {
  field: string;
  message: string;
}

export interface UserContext {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  managerId: string | null;
}

export interface SubmitValidationSummary {
  goalCount: number;
  totalWeightage: string;
  maxGoalsAllowed: number;
}

export interface SubmitValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  summary: SubmitValidationSummary;
}
