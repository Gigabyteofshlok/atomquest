import { fail, fromUnknownError, ok } from "@/lib/api/response";
import { getGoalSheetById } from "@/lib/db/goalSheets";
import {
  goalSchema,
  MAX_GOALS_PER_SHEET,
  toGoalSubmitPayload,
} from "@/lib/schemas/goal";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const sheetId = params.id;
    const supabase = createServerSupabaseClient();

    // 1. Auth check
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return fail("UNAUTHORIZED", "Authentication required.");
    }

    // 2. Sheet existence and ownership check
    const { data: sheet, errorMessage: sheetError } = await getGoalSheetById(
      supabase,
      sheetId,
    );

    if (sheetError) {
      return fail("INTERNAL_ERROR", "Failed to fetch sheet", { cause: sheetError });
    }

    if (!sheet) {
      return fail("NOT_FOUND", "Goal sheet not found.");
    }

    if (sheet.employee_id !== user.id) {
      return fail("FORBIDDEN", "You are not authorized to modify this sheet.");
    }

    // 3. Check current goal count to enforce max 8 rule
    const { count, error: countError } = await supabase
      .from("goals")
      .select("*", { count: "exact", head: true })
      .eq("sheet_id", sheetId);

    if (countError) {
      return fail("INTERNAL_ERROR", "Failed to verify goal limits");
    }

    if ((count ?? 0) >= MAX_GOALS_PER_SHEET) {
      return fail(
        "MAX_GOALS_EXCEEDED",
        `You have reached the maximum of ${MAX_GOALS_PER_SHEET} goals allowed per cycle.`,
      );
    }

    // 4. Parse payload
    const body = await request.json();
    const parsed = goalSchema.safeParse(body);

    if (!parsed.success) {
      return fail("VALIDATION_ERROR", "Invalid goal data provided.", parsed.error.flatten());
    }

    const payload = toGoalSubmitPayload(parsed.data);

    // 5. Insert to Database
    const { data: insertedGoal, error: insertError } = await supabase
      .from("goals")
      .insert({
        sheet_id: sheetId,
        ...payload,
      })
      .select()
      .single();

    if (insertError) {
      return fail("INTERNAL_ERROR", insertError.message);
    }

    return ok(insertedGoal);
  } catch (error) {
    return fromUnknownError(error, "Failed to create goal.");
  }
}
