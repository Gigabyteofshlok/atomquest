import type { SupabaseClient } from "@supabase/supabase-js";

export interface GoalCycleRecord {
  id: string;
  name: string;
  fiscal_year: string;
  goal_setting_opens: string;
  goal_setting_closes: string;
  is_active: boolean;
}

export async function getActiveCycle(
  supabase: SupabaseClient,
): Promise<{ data: GoalCycleRecord | null; errorMessage: string | null }> {
  const { data, error } = await supabase
    .from("goal_cycles")
    .select("id, name, fiscal_year, goal_setting_opens, goal_setting_closes, is_active")
    .eq("is_active", true)
    .limit(1)
    .maybeSingle();

  if (error) {
    return { data: null, errorMessage: error.message };
  }

  return { data: data as GoalCycleRecord | null, errorMessage: null };
}
