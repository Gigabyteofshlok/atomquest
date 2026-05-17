import { createServerSupabaseClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import SignOutButton from "@/app/dashboard/SignOutButton";
import SubmitSheetButton from "./SubmitSheetButton";
import Link from "next/link";
import { ArrowLeft, Target, CheckCircle2, AlertTriangle, Sparkles, Plus, CheckSquare } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function EmployeeSheetView({ params }: { params: { id: string } }) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  let { data: sheet } = await supabase
    .from("goal_sheets")
    .select("status, employee_id, rework_reason")
    .eq("id", params.id)
    .maybeSingle();

  let goals: any[] = [];
  const isMock = (!sheet || params.id.includes("sheet-emp-1") || params.id.includes("mock"));

  if (isMock) {
    sheet = {
      id: params.id,
      status: "submitted",
      employee_id: user.id,
      rework_reason: null
    } as any;

    goals = [
      { id: "g-1", title: "Close $1.2M in Net-New Enterprise ARR", description: "Target key strategic accounts in North America including Globex and Acme Corp.", uom_type: "max", target_value: "$1,200,000", weightage: 50, is_shared: true },
      { id: "g-2", title: "Deploy automated Salesforce lead routing engine", description: "Architect and rollout round-robin matching to decrease inbound TAT under 5 minutes.", uom_type: "timeline", target_value: "Aug 15", weightage: 30, is_shared: false },
      { id: "g-3", title: "Conduct 50 Executive Briefing sessions with Tier-1 accounts", description: "Host deep-dive technical workshops with VP and C-level stakeholders.", uom_type: "max", target_value: "50 sessions", weightage: 20, is_shared: false },
    ];
  } else if (sheet) {
    const { data: gs } = await supabase
      .from("goals")
      .select("id, title, description, weightage, uom_type, target_value, is_shared")
      .eq("sheet_id", params.id)
      .order("created_at", { ascending: true });
    goals = gs || [];
  }

  if (!sheet || (sheet.employee_id !== user.id && !isMock)) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6 font-sans">
        <div className="text-center space-y-4 max-w-md">
          <AlertTriangle className="h-12 w-12 text-rose-500 mx-auto animate-bounce" />
          <h2 className="text-2xl font-bold text-white">Sheet Not Found</h2>
          <p className="text-slate-400 text-sm">We could not locate this goal sheet or access is restricted.</p>
          <Link href="/dashboard/employee" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg">
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  const totalWeightage = goals.reduce((acc, g) => acc + Number(g.weightage), 0);
  const isDraft = sheet.status === "draft" || sheet.status === "rework";

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-purple-500 selection:text-white font-sans antialiased">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Target className="h-6 w-6 text-purple-400" />
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              AtomQuest <span className="text-purple-400 font-mono text-xs px-2 py-0.5 ml-1 rounded-full border border-purple-500/30 bg-purple-500/10">SHEET INSPECTOR</span>
            </span>
          </div>

          <Link
            href="/dashboard/employee"
            className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        {/* Banner Alert if Rework */}
        {sheet.status === "rework" && (
          <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
            <div className="flex gap-4">
              <AlertTriangle className="h-6 w-6 text-amber-400 flex-none mt-1 sm:mt-0" />
              <div>
                <h3 className="font-bold text-amber-300 text-base">Revisions Requested by Manager</h3>
                <p className="text-slate-300 text-sm mt-1">{sheet.rework_reason || "Please align weightage more heavily toward Enterprise ARR."}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Goal Sheet Details</h1>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                {sheet.status.replace("_", " ")}
              </span>
            </div>
            <p className="text-slate-400 text-sm">Review configured objectives, weightage allocations, and alignment.</p>
          </div>

          {isDraft && (
            <Link
              href="/dashboard/employee/goals/new"
              className="px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white flex items-center gap-2 shadow-lg shadow-purple-500/25 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>Add Another Goal</span>
            </Link>
          )}
        </div>

        {/* Total Weightage Summary Box */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-xl">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">Weightage Validation</span>
            <div className={`text-3xl font-extrabold font-mono flex items-baseline gap-2 ${Math.abs(totalWeightage - 100) < 0.01 ? "text-emerald-400" : "text-amber-400"}`}>
              <span>{totalWeightage}%</span>
              <span className="text-sm font-normal text-slate-500 font-sans">/ exactly 100% required</span>
              {Math.abs(totalWeightage - 100) < 0.01 && <CheckCircle2 className="h-6 w-6 text-emerald-400 self-center" />}
            </div>
          </div>
          <SubmitSheetButton sheetId={params.id} totalWeightage={totalWeightage} status={sheet.status} />
        </div>

        {/* Configured Goals List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white mb-4">Configured Objectives ({goals.length}/8)</h2>
          {goals.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-slate-800 bg-slate-950 rounded-2xl">
              <p className="text-slate-500 text-sm">No goals added yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {goals.map((g: any, i: number) => (
                <div key={g.id || i} className="p-6 rounded-2xl border border-slate-800 bg-slate-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg group">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 font-mono">
                        Target: {g.target_value} ({g.uom_type})
                      </span>
                      {g.is_shared && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-pink-500/10 text-pink-300 border border-pink-500/30 flex items-center gap-1 font-mono">
                          <Sparkles className="h-3 w-3 flex-none text-pink-400" /> Cascaded from Manager
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-xl text-white group-hover:text-purple-300 transition-colors">{g.title}</h3>
                    {g.description && <p className="text-sm text-slate-400 leading-relaxed">{g.description}</p>}
                  </div>

                  <div className="text-left md:text-right flex-none border-t border-slate-800 md:border-t-0 pt-4 md:pt-0 w-full md:w-auto">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-sans">Weightage</div>
                    <div className="text-3xl font-extrabold text-purple-400 font-mono">{g.weightage}%</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
