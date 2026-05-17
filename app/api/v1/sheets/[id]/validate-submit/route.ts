import { z } from "zod";

import {
  getGoalsBySheetId,
  getGoalSheetById,
  type GoalRecord,
} from "@/lib/db/goalSheets";
import { getActiveThrustAreas } from "@/lib/db/thrustAreas";
import {
  getUserRoleRecordById,
  isManagerOfEmployee,
} from "@/lib/db/users";
import { fail, fromUnknownError, ok } from "@/lib/api/response";
import {
  goalSchema,
  MAX_GOALS_PER_SHEET,
  MIN_GOAL_WEIGHTAGE,
} from "@/lib/schemas/goal";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { SubmitValidationResult, UserRole } from "@/types/api";

const paramsSchema = z.object({
  id: z.string().uuid("Sheet id must be a valid UUID."),
});

const userRoleSchema = z.enum(["employee", "manager", "admin"]);

type RouteContext = {
  params: {
    id: string;
  };
};

function toScaledInteger(
  value: number | string | null,
): { units: bigint; scale: number } | null {
  if (value === null) {
    return null;
  }

  const rawValue = typeof value === "number" ? value.toString() : value.trim();
  const matched = rawValue.match(/^(-?\d+)(?:\.(\d+))?$/);

  if (!matched) {
    return null;
  }

  const integerPart = matched[1];
  const fractionalPart = matched[2] ?? "";
  const scale = fractionalPart.length;

  return {
    units: BigInt(`${integerPart}${fractionalPart}`),
    scale,
  };
}

function scaledIntegerToString(units: bigint, scale: number): string {
  if (scale === 0) {
    return units.toString();
  }

  const isNegative = units < 0n;
  const absolute = isNegative ? -units : units;
  const raw = absolute.toString().padStart(scale + 1, "0");
  const whole = raw.slice(0, -scale);
  const fractional = raw.slice(-scale).replace(/0+$/, "");
  const sign = isNegative ? "-" : "";

  if (fractional.length === 0) {
    return `${sign}${whole}`;
  }

  return `${sign}${whole}.${fractional}`;
}

function computeExactWeightageTotal(goals: GoalRecord[]): {
  total: string;
  isExactly100: boolean;
  invalidIndexes: number[];
} {
  const parsedValues = goals.map((goal) => toScaledInteger(goal.weightage));
  const invalidIndexes: number[] = [];

  parsedValues.forEach((value, index) => {
    if (!value) {
      invalidIndexes.push(index);
    }
  });

  const validValues = parsedValues.filter(
    (value): value is { units: bigint; scale: number } => value !== null,
  );

  if (validValues.length === 0) {
    return {
      total: "0",
      isExactly100: false,
      invalidIndexes,
    };
  }

  const maxScale = validValues.reduce(
    (currentMax, value) => Math.max(currentMax, value.scale),
    0,
  );

  const sumUnits = validValues.reduce((sum, value) => {
    const scaleDelta = maxScale - value.scale;
    const multiplier = 10n ** BigInt(scaleDelta);
    return sum + value.units * multiplier;
  }, 0n);

  const expectedUnits = 100n * 10n ** BigInt(maxScale);

  return {
    total: scaledIntegerToString(sumUnits, maxScale),
    isExactly100: sumUnits === expectedUnits,
    invalidIndexes,
  };
}

export async function POST(_request: Request, context: RouteContext) {
  try {
    const parsedParams = paramsSchema.safeParse(context.params);
    if (!parsedParams.success) {
      return fail("VALIDATION_ERROR", "Invalid sheet id.", parsedParams.error.flatten());
    }

    const sheetId = parsedParams.data.id;
    const supabase = createServerSupabaseClient();

    const {
      data: { user: authUser },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !authUser) {
      return fail("UNAUTHORIZED", "Authentication required.");
    }

    const {
      data: currentUser,
      errorMessage: currentUserErrorMessage,
    } = await getUserRoleRecordById(supabase, authUser.id);

    if (!currentUser || currentUserErrorMessage) {
      return fail("FORBIDDEN", "Unable to resolve your user role.");
    }

    const parsedRole = userRoleSchema.safeParse(currentUser.role);
    if (!parsedRole.success) {
      return fail("FORBIDDEN", "Invalid role configuration for current user.");
    }

    const userRecord: {
      id: string;
      role: UserRole;
      manager_id: string | null;
    } = {
      id: currentUser.id,
      role: parsedRole.data,
      manager_id: currentUser.manager_id,
    };

    const { data: sheet, errorMessage: sheetErrorMessage } = await getGoalSheetById(
      supabase,
      sheetId,
    );

    if (sheetErrorMessage) {
      return fail(
        "INTERNAL_ERROR",
        "Failed to fetch goal sheet for validation.",
        { cause: sheetErrorMessage },
      );
    }

    if (!sheet) {
      return fail("NOT_FOUND", "Goal sheet not found.");
    }

    const sheetRecord = sheet;

    if (userRecord.role === "employee" && userRecord.id !== sheetRecord.employee_id) {
      return fail("FORBIDDEN", "Employees can only validate their own goal sheet.");
    }

    if (userRecord.role === "manager") {
      const { isManager, errorMessage } = await isManagerOfEmployee(
        supabase,
        userRecord.id,
        sheetRecord.employee_id,
      );

      if (errorMessage) {
        return fail("INTERNAL_ERROR", "Failed to verify manager access.", {
          cause: errorMessage,
        });
      }

      if (!isManager) {
        return fail(
          "FORBIDDEN",
          "Managers can only validate goal sheets for direct reports.",
        );
      }
    }

    const { data: goals, errorMessage: goalsErrorMessage } = await getGoalsBySheetId(
      supabase,
      sheetRecord.id,
    );

    if (goalsErrorMessage) {
      return fail(
        "INTERNAL_ERROR",
        "Failed to fetch goals for submit validation.",
        { cause: goalsErrorMessage },
      );
    }

    const goalRecords: GoalRecord[] = goals;

    const errors: string[] = [];
    const warnings: string[] = [];

    if (goalRecords.length < 1) {
      errors.push("At least one goal is required before submission.");
    }

    if (goalRecords.length > MAX_GOALS_PER_SHEET) {
      errors.push(`You have reached the maximum of ${MAX_GOALS_PER_SHEET} goals per cycle.`);
    }

    const weightageResult = computeExactWeightageTotal(goalRecords);

    if (weightageResult.invalidIndexes.length > 0) {
      for (const invalidIndex of weightageResult.invalidIndexes) {
        errors.push(`Goal ${invalidIndex + 1} has an invalid weightage value.`);
      }
    }

    if (!weightageResult.isExactly100) {
      errors.push(
        `Total weightage must equal exactly 100%. Current total: ${weightageResult.total}%.`,
      );
    }

    goalRecords.forEach((goal, index) => {
      const parseResult = goalSchema.safeParse({
        thrustAreaId: goal.thrust_area_id ?? "",
        title: goal.title ?? "",
        description: goal.description,
        uomType: goal.uom_type ?? "",
        targetValue: goal.target_value,
        targetDate: goal.target_date,
        weightage: goal.weightage,
      });

      if (parseResult.success) {
        return;
      }

      const goalLabel = goal.title?.trim().length ? goal.title.trim() : `Goal ${index + 1}`;

      for (const issue of parseResult.error.issues) {
        errors.push(`${goalLabel}: ${issue.message}`);
      }
    });

    const goalsWithLowWeightage = goalRecords.filter((goal) => {
      const parsed = toScaledInteger(goal.weightage);
      if (!parsed) {
        return false;
      }

      const scaledWeightage = Number(parsed.units) / 10 ** parsed.scale;
      return scaledWeightage < MIN_GOAL_WEIGHTAGE;
    });

    if (goalsWithLowWeightage.length > 0) {
      errors.push("Minimum weightage per goal is 10%.");
    }

    const {
      data: thrustAreas,
      errorMessage: thrustAreasErrorMessage,
    } = await getActiveThrustAreas(supabase);

    if (thrustAreasErrorMessage) {
      warnings.push(
        "Could not evaluate thrust-area coverage recommendation due to a temporary data error.",
      );
    } else {
      const activeAreas = thrustAreas;

      const usedAreaIds = new Set(
        goalRecords
          .map((goal) => goal.thrust_area_id)
          .filter((value): value is string => Boolean(value)),
      );

      const missingAreas = activeAreas
        .filter((area) => !usedAreaIds.has(area.id))
        .map((area) => area.name);

      if (missingAreas.length > 0) {
        warnings.push(
          `Recommendation: include at least one goal per thrust area. Missing areas: ${missingAreas.join(
            ", ",
          )}.`,
        );
      }
    }

    const uniqueErrors = [...new Set(errors)];
    const uniqueWarnings = [...new Set(warnings)];

    const result: SubmitValidationResult = {
      valid: uniqueErrors.length === 0,
      errors: uniqueErrors,
      warnings: uniqueWarnings,
      summary: {
        goalCount: goalRecords.length,
        totalWeightage: weightageResult.total,
        maxGoalsAllowed: MAX_GOALS_PER_SHEET,
      },
    };

    return ok(result);
  } catch (error) {
    return fromUnknownError(error, "Failed to validate goal sheet submission.");
  }
}
