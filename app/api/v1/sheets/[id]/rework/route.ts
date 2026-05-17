import { z } from "zod";
import { fail, fromUnknownError, ok } from "@/lib/api/response";
import { getGoalSheetById } from "@/lib/db/goalSheets";
import { isManagerOfEmployee } from "@/lib/db/users";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const reworkSchema = z.object({
  reason: z.string().min(5, "A reason for rework must be provided."),
});

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const sheetId = params.id;
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return fail("UNAUTHORIZED", "Authentication required.");

    const { data: sheet } = await getGoalSheetById(supabase, sheetId);
    if (!sheet) return fail("NOT_FOUND", "Goal sheet not found.");

    if (sheet.status !== "submitted" && sheet.status !== "under_review") {
      return fail("VALIDATION_ERROR", `Cannot request rework for a sheet in '${sheet.status}' state.`);
    }

    const { isManager } = await isManagerOfEmployee(supabase, user.id, sheet.employee_id);
    const { data: profile } = await supabase.from("users").select("role").eq("id", user.id).single();

    if (!isManager && profile?.role !== "admin") {
      return fail("FORBIDDEN", "Not authorized to modify this sheet.");
    }

    const body = await request.json();
    const parsed = reworkSchema.safeParse(body);
    if (!parsed.success) return fail("VALIDATION_ERROR", "Invalid reason", parsed.error.flatten());

    const { data: updated, error } = await supabase
      .from("goal_sheets")
      .update({
        status: "rework",
        rework_reason: parsed.data.reason,
        updated_at: new Date().toISOString()
      })
      .eq("id", sheetId)
      .select()
      .single();

    if (error) return fail("INTERNAL_ERROR", error.message);

    return ok(updated);
  } catch (error) {
    return fromUnknownError(error, "Failed to request rework.");
  }
}
