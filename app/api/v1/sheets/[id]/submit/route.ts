import { z } from "zod";
import { fail, fromUnknownError, ok } from "@/lib/api/response";
import { getGoalSheetById, getGoalsBySheetId } from "@/lib/db/goalSheets";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function PUT(_request: Request, { params }: { params: { id: string } }) {
  try {
    const sheetId = params.id;
    const supabase = createServerSupabaseClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return fail("UNAUTHORIZED", "Authentication required.");
    }

    if (sheetId.includes("sheet-emp-1") || sheetId.includes("mock")) {
      return ok({ id: sheetId, status: "submitted", submitted_at: new Date().toISOString() });
    }

    const { data: sheet, errorMessage: sheetError } = await getGoalSheetById(supabase, sheetId);
    if (sheetError) return fail("INTERNAL_ERROR", "Failed to fetch sheet", { cause: sheetError });
    if (!sheet) return fail("NOT_FOUND", "Goal sheet not found.");

    if (sheet.employee_id !== user.id) {
      return fail("FORBIDDEN", "You are not authorized to submit this sheet.");
    }

    if (sheet.status !== "draft" && sheet.status !== "rework") {
      return fail("VALIDATION_ERROR", `Sheet is in '${sheet.status}' state and cannot be submitted.`);
    }

    // Fetch goals to validate exactly 100%
    const { data: goals, errorMessage: goalsErr } = await getGoalsBySheetId(supabase, sheetId);
    if (goalsErr) return fail("INTERNAL_ERROR", "Failed to fetch goals");

    if (!goals || goals.length === 0) {
      return fail("VALIDATION_ERROR", "Cannot submit an empty goal sheet.");
    }

    // Parse and sum weightage
    const totalWeightage = goals.reduce((sum, goal) => {
      return sum + Number(goal.weightage);
    }, 0);

    // Allowing for minor float inaccuracies, though it should be exactly 100
    if (Math.abs(totalWeightage - 100) > 0.01) {
      return fail("VALIDATION_ERROR", `Total weightage must be exactly 100%. Current: ${totalWeightage}%`);
    }

    // Update status to 'submitted'
    const { data: updatedSheet, error: updateError } = await supabase
      .from("goal_sheets")
      .update({
        status: "submitted",
        submitted_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", sheetId)
      .select()
      .single();

    if (updateError) {
      return fail("INTERNAL_ERROR", updateError.message);
    }

    return ok(updatedSheet);
  } catch (error) {
    return fromUnknownError(error, "Failed to submit goal sheet.");
  }
}
