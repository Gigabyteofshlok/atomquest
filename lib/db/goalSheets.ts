import type { SupabaseClient } from "@supabase/supabase-js";

export interface GoalSheetRecord {
  id: string;
  employee_id: string;
  status: string;
}

export interface GoalRecord {
  id: string;
  title: string | null;
  description: string | null;
  thrust_area_id: string | null;
  uom_type: string | null;
  target_value: number | string | null;
  target_date: string | null;
  weightage: number | string | null;
}

export async function getGoalSheetById(
  supabase: SupabaseClient,
  sheetId: string,
): Promise<{ data: GoalSheetRecord | null; errorMessage: string | null }> {
  const { data, error } = await supabase
    .from("goal_sheets")
    .select("id, employee_id, status")
    .eq("id", sheetId)
    .maybeSingle();

  if (error) {
    return { data: null, errorMessage: error.message };
  }

  if (!data) {
    return { data: null, errorMessage: null };
  }

  return {
    data: {
      id: data.id,
      employee_id: data.employee_id,
      status: data.status,
    },
    errorMessage: null,
  };
}

export async function getGoalsBySheetId(
  supabase: SupabaseClient,
  sheetId: string,
): Promise<{ data: GoalRecord[]; errorMessage: string | null }> {
  const { data, error } = await supabase
    .from("goals")
    .select(
      "id, title, description, thrust_area_id, uom_type, target_value, target_date, weightage",
    )
    .eq("sheet_id", sheetId)
    .order("display_order", { ascending: true });

  if (error) {
    return { data: [], errorMessage: error.message };
  }

  const mapped: GoalRecord[] = (data ?? []).map((goal) => ({
    id: goal.id,
    title: goal.title,
    description: goal.description,
    thrust_area_id: goal.thrust_area_id,
    uom_type: goal.uom_type,
    target_value: goal.target_value,
    target_date: goal.target_date,
    weightage: goal.weightage,
  }));

  return { data: mapped, errorMessage: null };
}
