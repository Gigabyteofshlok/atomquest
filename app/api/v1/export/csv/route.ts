import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return new Response("Unauthorized", { status: 401 });

    const { data: profile } = await supabase.from("users").select("role, id").eq("id", user.id).single();

    // Export logic depends on role
    let csvString = "Goal ID,Title,Employee,Thrust Area,Weightage,Target Value,UoM Type,Status\n";

    if (profile?.role === "manager") {
      const { data: employees } = await supabase.from("users").select("id").eq("manager_id", user.id);
      const employeeIds = employees?.map(e => e.id) || [];
      const { data: goals } = await supabase
        .from("goals")
        .select("id, title, weightage, target_value, uom_type, goal_sheets!inner(employee_id, status), thrust_areas(name), users!primary_owner_id(full_name)")
        .in("goal_sheets.employee_id", employeeIds);

      goals?.forEach(g => {
        const usersObj: any = g.users;
        const thrustAreasObj: any = g.thrust_areas;
        const goalSheetsObj: any = g.goal_sheets;

        const emp = Array.isArray(usersObj) ? usersObj[0]?.full_name : usersObj?.full_name;
        const ta = Array.isArray(thrustAreasObj) ? thrustAreasObj[0]?.name : thrustAreasObj?.name;
        const sheet = Array.isArray(goalSheetsObj) ? goalSheetsObj[0] : goalSheetsObj;
        
        csvString += `"${g.id}","${g.title.replace(/"/g, '""')}","${emp || 'Unknown'}","${ta || 'Unknown'}","${g.weightage}","${g.target_value || ''}","${g.uom_type}","${sheet?.status}"\n`;
      });
    }

    return new Response(csvString, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": 'attachment; filename="goal_export.csv"',
      },
    });
  } catch (error) {
    return new Response("Export failed", { status: 500 });
  }
}
