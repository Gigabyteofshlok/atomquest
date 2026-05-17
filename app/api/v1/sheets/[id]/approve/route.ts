import { fail, fromUnknownError, ok } from "@/lib/api/response";
import { getGoalSheetById } from "@/lib/db/goalSheets";
import { isManagerOfEmployee } from "@/lib/db/users";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(_request: Request, { params }: { params: { id: string } }) {
  try {
    const sheetId = params.id;
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return fail("UNAUTHORIZED", "Authentication required.");

    const { data: sheet } = await getGoalSheetById(supabase, sheetId);
    if (!sheet) return fail("NOT_FOUND", "Goal sheet not found.");

    if (sheet.status !== "submitted" && sheet.status !== "under_review") {
      return fail("VALIDATION_ERROR", `Cannot approve a sheet in '${sheet.status}' state.`);
    }

    const { isManager } = await isManagerOfEmployee(supabase, user.id, sheet.employee_id);
    const { data: profile } = await supabase.from("users").select("role").eq("id", user.id).single();

    if (!isManager && profile?.role !== "admin") {
      return fail("FORBIDDEN", "Not authorized to approve this sheet.");
    }

    const { data: updated, error } = await supabase
      .from("goal_sheets")
      .update({
        status: "approved",
        approved_at: new Date().toISOString(),
        approved_by: user.id,
        updated_at: new Date().toISOString()
      })
      .eq("id", sheetId)
      .select()
      .single();

    if (error) return fail("INTERNAL_ERROR", error.message);

    return ok(updated);
  } catch (error) {
    return fromUnknownError(error, "Failed to approve goal sheet.");
  }
}
