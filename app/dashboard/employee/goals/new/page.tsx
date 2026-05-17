import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getActiveCycle } from "@/lib/db/cycles";
import { getActiveThrustAreas } from "@/lib/db/thrustAreas";
import NewGoalClient from "./NewGoalClient";

export const dynamic = "force-dynamic";

export default async function NewGoalPage() {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: cycle, errorMessage: cycleErr } = await getActiveCycle(supabase);
  if (cycleErr || !cycle) {
    return (
      <div className="p-6">
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-rose-800">
          No active goal setting cycle found. Please contact an Administrator.
        </div>
      </div>
    );
  }

  // Fetch or create the goal sheet for the active cycle
  let { data: sheets, error: sheetFetchErr } = await supabase
    .from("goal_sheets")
    .select("id, status")
    .eq("employee_id", user.id)
    .eq("cycle_id", cycle.id)
    .limit(1);

  if (sheetFetchErr) {
    return <div>Error fetching goal sheet.</div>;
  }

  let sheetId = sheets?.[0]?.id;
  let status = sheets?.[0]?.status;

  if (!sheetId) {
    // Create new sheet
    const { data: newSheet, error: sheetCreateErr } = await supabase
      .from("goal_sheets")
      .insert({
        employee_id: user.id,
        cycle_id: cycle.id,
        status: "draft",
      })
      .select("id, status")
      .single();

    if (sheetCreateErr || !newSheet) {
      return <div>Failed to initialize your goal sheet. Please try again.</div>;
    }
    sheetId = newSheet.id;
    status = newSheet.status;
  }

  if (status !== "draft" && status !== "rework") {
    // Sheet is no longer in a draft state, redirect to view mode
    redirect(`/dashboard/employee/goals/${sheetId}`);
  }

  const { data: thrustAreas } = await getActiveThrustAreas(supabase);

  // Fetch existing goals to compute current weightage and count
  const { data: existingGoals, error: goalsErr } = await supabase
    .from("goals")
    .select("id, weightage")
    .eq("sheet_id", sheetId);

  if (goalsErr) {
    return <div>Error fetching existing goals.</div>;
  }

  const currentTotal = (existingGoals || []).reduce(
    (acc, goal) => acc + Number(goal.weightage),
    0,
  );
  const existingGoalCount = (existingGoals || []).length;

  // Fetch manager's goals if applicable
  const { data: profile } = await supabase.from("users").select("manager_id").eq("id", user.id).single();
  let managerGoals: any[] = [];
  if (profile?.manager_id) {
    const { data: mSheet } = await supabase.from("goal_sheets").select("id").eq("employee_id", profile.manager_id).eq("cycle_id", cycle.id).single();
    if (mSheet) {
      const { data: mGoals } = await supabase.from("goals").select("id, sheet_id, title, description, uom_type, target_value, target_date, thrust_area_id").eq("sheet_id", mSheet.id);
      managerGoals = mGoals || [];
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-8 px-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Add New Goal</h1>
        <p className="text-sm text-slate-600">
          Cycle: {cycle.name} | Status: Draft
        </p>
      </div>

      <NewGoalClient
        sheetId={sheetId}
        thrustAreas={thrustAreas || []}
        initialTotal={currentTotal}
        existingGoalCount={existingGoalCount}
        managerGoals={managerGoals}
      />
    </div>
  );
}
