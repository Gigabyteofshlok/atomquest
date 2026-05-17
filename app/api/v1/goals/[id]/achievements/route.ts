import { z } from "zod";
import { fail, fromUnknownError, ok } from "@/lib/api/response";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const achievementSchema = z.object({
  quarter: z.enum(["Q1", "Q2", "Q3", "Q4"]),
  actual_value: z.number().optional(),
  status: z.enum(["not_started", "on_track", "completed", "at_risk", "missed"]),
  employee_notes: z.string().max(1000).optional(),
});

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const goalId = params.id;
    const supabase = createServerSupabaseClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return fail("UNAUTHORIZED", "Authentication required.");

    // Verify goal ownership and sheet status
    const { data: goal } = await supabase
      .from("goals")
      .select("sheet_id, goal_sheets(employee_id, status)")
      .eq("id", goalId)
      .single();

    if (!goal || !goal.goal_sheets) return fail("NOT_FOUND", "Goal not found.");
    
    const sheet = Array.isArray(goal.goal_sheets) ? goal.goal_sheets[0] : goal.goal_sheets;
    if (!sheet) return fail("NOT_FOUND", "Goal sheet missing.");

    if (sheet.employee_id !== user.id) return fail("FORBIDDEN", "Not authorized.");
    if (sheet.status !== "approved" && sheet.status !== "locked") {
      return fail("VALIDATION_ERROR", "Can only record achievements on approved goal sheets.");
    }

    const body = await request.json();
    const parsed = achievementSchema.safeParse(body);
    if (!parsed.success) return fail("VALIDATION_ERROR", "Invalid data.", parsed.error.flatten());

    const { quarter, actual_value, status, employee_notes } = parsed.data;

    // In a real app, we'd also check if the quarter is currently open via goal_cycles dates

    const { data: upserted, error } = await supabase
      .from("achievements")
      .upsert({
        goal_id: goalId,
        quarter,
        actual_value: actual_value ?? null,
        status,
        employee_notes: employee_notes ?? null,
        updated_by: user.id,
        updated_at: new Date().toISOString()
      }, { onConflict: "goal_id, quarter" })
      .select()
      .single();

    if (error) return fail("INTERNAL_ERROR", error.message);

    return ok(upserted);

  } catch (error) {
    return fromUnknownError(error, "Failed to record achievement.");
  }
}
