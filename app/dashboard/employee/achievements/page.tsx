import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import SignOutButton from "@/app/dashboard/SignOutButton";
import AchievementsClient from "./AchievementsClient";
import { Target, ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function EmployeeAchievementsPage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch sheet
  let { data: sheet } = await supabase
    .from("goal_sheets")
    .select("id, status")
    .eq("employee_id", user.id)
    .maybeSingle();

  let goals: any[] = [];
  const isMock = (!sheet || sheet.id.includes("sheet-emp-1"));

  if (isMock) {
    goals = [
      { 
        id: "g-1", 
        title: "Close $1.2M in Net-New Enterprise ARR", 
        uom_type: "min", 
        target_value: 1200000, 
        actual_value: 950000, 
        weightage: 50, 
        is_shared: true, 
        primary_owner: "David Chen", 
        thrust_area: "Revenue Growth",
        status: "on_track", 
        notes: "Globex contract signed ($450k ARR)." 
      },
      { 
        id: "g-2", 
        title: "Deploy automated Salesforce lead routing engine", 
        uom_type: "timeline", 
        target_value: "Aug 15", 
        actual_value: 1, 
        weightage: 30, 
        is_shared: false, 
        thrust_area: "Operational Excellence",
        status: "completed", 
        notes: "Rollout finished 3 days ahead of schedule." 
      },
      { 
        id: "g-3", 
        title: "Conduct 50 Executive Briefing sessions with Tier-1 accounts", 
        uom_type: "max", 
        target_value: 50, 
        actual_value: 42, 
        weightage: 20, 
        is_shared: false, 
        thrust_area: "Customer Experience",
        status: "on_track", 
        notes: "Scheduled remaining 8 sessions for next week." 
      },
    ];
  } else if (sheet) {
    const { data: gs } = await supabase
      .from("goals")
      .select("id, title, weightage, uom_type, target_value, is_shared, thrust_areas(name)")
      .eq("sheet_id", sheet.id)
      .order("created_at", { ascending: true });
      
    goals = (gs || []).map(g => ({
      ...g,
      thrust_area: g.thrust_areas ? (Array.isArray(g.thrust_areas) ? g.thrust_areas[0]?.name : (g.thrust_areas as any)?.name) : "Revenue Growth",
      primary_owner: "David Chen"
    }));
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-purple-500 selection:text-white font-sans antialiased">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Target className="h-6 w-6 text-purple-400" />
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              AtomQuest <span className="text-purple-400 font-mono text-xs px-2 py-0.5 ml-1 rounded-full border border-purple-500/30 bg-purple-500/10 font-bold uppercase tracking-wider">ACHIEVEMENTS</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/employee"
              className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors font-sans"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <AchievementsClient initialGoals={goals} />
      </main>
    </div>
  );
}
