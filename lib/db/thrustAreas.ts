import type { SupabaseClient } from "@supabase/supabase-js";

export interface ThrustAreaRecord {
  id: string;
  name: string;
}

export async function getActiveThrustAreas(
  supabase: SupabaseClient,
): Promise<{ data: ThrustAreaRecord[]; errorMessage: string | null }> {
  const { data, error } = await supabase
    .from("thrust_areas")
    .select("id, name")
    .eq("is_active", true);

  if (error) {
    return { data: [], errorMessage: error.message };
  }

  const mapped: ThrustAreaRecord[] = (data ?? []).map((area) => ({
    id: area.id,
    name: area.name,
  }));

  return { data: mapped, errorMessage: null };
}
