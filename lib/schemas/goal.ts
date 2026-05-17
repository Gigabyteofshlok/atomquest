import { z } from "zod";

import type { GoalUomType } from "@/types/api";

export const MIN_GOAL_WEIGHTAGE = 10;
export const MAX_GOAL_WEIGHTAGE = 100;
export const MAX_GOALS_PER_SHEET = 8;
export const MAX_GOAL_TITLE_LENGTH = 200;
export const MAX_GOAL_DESCRIPTION_LENGTH = 2000;

export const GOAL_UOM_TYPES = ["min", "max", "timeline", "zero"] as const;

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const nullableTextSchema = z.preprocess(
  (value: unknown) => {
    if (value === null || value === undefined) {
      return null;
    }
    if (typeof value === "string" && value.trim().length === 0) {
      return null;
    }
    return value;
  },
  z
    .string()
    .trim()
    .max(
      MAX_GOAL_DESCRIPTION_LENGTH,
      `Description must be at most ${MAX_GOAL_DESCRIPTION_LENGTH} characters.`,
    )
    .nullable(),
);

const nullableNumberSchema = z.preprocess(
  (value: unknown) => {
    if (value === "" || value === null || value === undefined) {
      return null;
    }

    if (typeof value === "string") {
      const parsed = Number(value.trim());
      return Number.isFinite(parsed) ? parsed : value;
    }

    return value;
  },
  z.number({ invalid_type_error: "Target value must be a valid number." }).finite().nullable(),
);

const nullableIsoDateSchema = z.preprocess(
  (value: unknown) => {
    if (value === "" || value === null || value === undefined) {
      return null;
    }
    return value;
  },
  z
    .string()
    .regex(ISO_DATE_PATTERN, "Target date must be in YYYY-MM-DD format.")
    .nullable(),
);

const weightageSchema = z.preprocess(
  (value: unknown) => {
    if (typeof value === "string") {
      const parsed = Number(value.trim());
      return Number.isFinite(parsed) ? parsed : value;
    }
    return value;
  },
  z
    .number({ invalid_type_error: "Weightage must be a valid number." })
    .finite()
    .min(MIN_GOAL_WEIGHTAGE, "Minimum weightage per goal is 10%.")
    .max(MAX_GOAL_WEIGHTAGE, "Weightage cannot exceed 100%."),
);

export const goalSchema = z
  .object({
    thrustAreaId: z.string().uuid("Select a valid thrust area."),
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters.")
      .max(
        MAX_GOAL_TITLE_LENGTH,
        `Title must be at most ${MAX_GOAL_TITLE_LENGTH} characters.`,
      ),
    description: nullableTextSchema.optional().default(null),
    uomType: z.enum(GOAL_UOM_TYPES, {
      errorMap: () => ({ message: "Select a valid UoM type." }),
    }),
    targetValue: nullableNumberSchema.optional().default(null),
    targetDate: nullableIsoDateSchema.optional().default(null),
    weightage: weightageSchema,
    displayOrder: z.number().int().positive().optional(),
    isShared: z.boolean().optional().default(false),
    sharedFromGoalId: z.string().uuid().nullable().optional().default(null),
    primaryOwnerId: z.string().uuid().nullable().optional().default(null),
  })
  .strict()
  .superRefine((value, ctx) => {
    const uomType = value.uomType as GoalUomType;

    if (uomType === "timeline") {
      if (!value.targetDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["targetDate"],
          message: "Target date is required for timeline goals.",
        });
      }
      if (value.targetValue !== null) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["targetValue"],
          message: "Target value must be empty for timeline goals.",
        });
      }
      return;
    }

    if (uomType === "zero") {
      if (value.targetDate !== null) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["targetDate"],
          message: "Target date must be empty for zero-type goals.",
        });
      }
      if (value.targetValue !== null && value.targetValue !== 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["targetValue"],
          message: "Target value for zero-type goals must be 0.",
        });
      }
      return;
    }

    if (value.targetValue === null) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["targetValue"],
        message: "Target value is required for min/max goals.",
      });
    } else if (value.targetValue < 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["targetValue"],
        message: "Target value cannot be negative.",
      });
    }

    if (value.targetDate !== null) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["targetDate"],
        message: "Target date must be empty for min/max goals.",
      });
    }
  });

export type GoalFormInput = z.input<typeof goalSchema>;
export type GoalFormValues = z.infer<typeof goalSchema>;

export interface GoalSubmitPayload {
  thrust_area_id: string;
  title: string;
  description: string | null;
  uom_type: GoalUomType;
  target_value: number | null;
  target_date: string | null;
  weightage: number;
  display_order?: number;
  is_shared?: boolean;
  shared_from_goal_id?: string | null;
  primary_owner_id?: string | null;
}

export function normalizeGoalValues(values: GoalFormValues): GoalFormValues {
  if (values.uomType === "timeline") {
    return {
      ...values,
      targetValue: null,
    };
  }

  if (values.uomType === "zero") {
    return {
      ...values,
      targetValue: 0,
      targetDate: null,
    };
  }

  return {
    ...values,
    targetDate: null,
  };
}

export function toGoalSubmitPayload(values: GoalFormValues): GoalSubmitPayload {
  const normalized = normalizeGoalValues(values);

  return {
    thrust_area_id: normalized.thrustAreaId,
    title: normalized.title.trim(),
    description: normalized.description?.trim() ?? null,
    uom_type: normalized.uomType,
    target_value: normalized.targetValue,
    target_date: normalized.targetDate,
    weightage: normalized.weightage,
    display_order: normalized.displayOrder,
    is_shared: normalized.isShared,
    shared_from_goal_id: normalized.sharedFromGoalId,
    primary_owner_id: normalized.primaryOwnerId,
  };
}

export function getGoalDefaultValues(): GoalFormValues {
  return {
    thrustAreaId: "",
    title: "",
    description: null,
    uomType: "min",
    targetValue: null,
    targetDate: null,
    weightage: MIN_GOAL_WEIGHTAGE,
    displayOrder: 1,
    isShared: false,
    sharedFromGoalId: null,
    primaryOwnerId: null,
  };
}
