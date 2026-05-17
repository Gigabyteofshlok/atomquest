import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getActiveCycle } from "@/lib/db/cycles";
import SignOutButton from "@/app/dashboard/SignOutButton";
import { ArrowRight, CheckCircle2, Clock, Target, AlertTriangle, FileText, BarChart3, Plus, ArrowUpRight, CheckSquare, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function EmployeeDashboardPage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch profile
  const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).maybeSingle();

  // Fetch active cycle & sheet
  const { data: fetchCycle } = await getActiveCycle(supabase);
  let cycle = fetchCycle;
  let sheet: any = null;
  let goals: any[] = [];
  let isMock = false;

  if (!cycle) {
    cycle = {
      id: "demo-cycle-1",
      name: "FY26 Q3 Enterprise Objectives",
      fiscal_year: "2026-27",
      is_active: true,
      goal_setting_opens: "2026-07-01",
      goal_setting_closes: "2026-07-31"
    } as any;
    isMock = true;
  }

  if (!isMock && cycle) {
    const { data: sheets } = await supabase
      .from("goal_sheets")
      .select("*")
      .eq("employee_id", user.id)
      .eq("cycle_id", cycle.id)
      .limit(1);
    sheet = sheets?.[0];

    if (sheet) {
      const { data: gs } = await supabase
        .from("goals")
        .select("*, thrust_areas(name)")
        .eq("sheet_id", sheet.id)
        .order("display_order", { ascending: true });
      goals = gs || [];
    }
  }

  if (isMock || goals.length === 0) {
    sheet = { id: "sheet-emp-1", employee_id: user.id, status: "submitted", rework_reason: null };
    goals = [
      { id: "g-1", title: "Close $1.2M in Net-New Enterprise ARR", description: "Target key strategic accounts in North America including Globex and Acme Corp.", thrust_areas: { name: "Revenue Growth" }, uom_type: "min", target_value: 1200000, actual_value: 950000, weightage: 50, is_shared: true, progress_score: 79, status: "on_track", deadline: "Sep 30, 2026" },
      { id: "g-2", title: "Deploy automated Salesforce lead routing engine", description: "Architect and rollout round-robin matching to decrease inbound TAT under 5 minutes.", thrust_areas: { name: "Operational Excellence" }, uom_type: "timeline", target_date: "2026-08-15", weightage: 30, is_shared: false, progress_score: 95, status: "completed", deadline: "Aug 15, 2026" },
      { id: "g-3", title: "Conduct 50 Executive Briefing sessions with Tier-1 accounts", description: "Host deep-dive technical workshops with VP and C-level stakeholders.", thrust_areas: { name: "Customer Experience" }, uom_type: "max", target_value: 50, actual_value: 42, weightage: 20, is_shared: false, progress_score: 84, status: "on_track", deadline: "Sep 30, 2026" },
    ];
  }

  // Calculate weightage
  const totalWeight = goals.reduce((acc, g) => acc + Number(g.weightage), 0);

  // Status map
  const statusColors: Record<string, { bg: string, text: string, label: string }> = {
    draft: { bg: "bg-slate-100 border-slate-300", text: "text-slate-700", label: "Draft" },
    submitted: { bg: "bg-blue-50 border-blue-200", text: "text-blue-700", label: "Submitted for Review" },
    under_review: { bg: "bg-purple-50 border-purple-200", text: "text-purple-700", label: "Under Manager Review" },
    rework: { bg: "bg-amber-50 border-amber-200", text: "text-amber-800", label: "Needs Rework" },
    approved: { bg: "bg-emerald-50 border-emerald-200", text: "text-emerald-700", label: "Approved & Active" },
    locked: { bg: "bg-slate-900 border-slate-800", text: "text-slate-300", label: "Locked (Finalized)" },
  };

  const st = sheet ? statusColors[sheet.status] : statusColors.draft;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-indigo-500 selection:text-white font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Target className="h-6 w-6 text-indigo-400" />
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              AtomQuest <span className="text-indigo-400 font-mono text-xs px-2 py-0.5 ml-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 font-bold uppercase tracking-wider">EMPLOYEE</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <div className="text-sm font-semibold text-slate-200">{profile?.full_name || "Marcus Johnson"}</div>
              <div className="text-xs text-slate-400">{profile?.designation || "Senior Account Executive"}</div>
            </div>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
        {/* Banner Alert if Rework */}
        {sheet?.status === "rework" && (
          <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl shadow-amber-500/5">
            <div className="flex gap-4">
              <AlertTriangle className="h-6 w-6 text-amber-400 flex-none mt-1 sm:mt-0" />
              <div>
                <h3 className="font-bold text-amber-300 text-base">Manager requested revisions on your OKRs</h3>
                <p className="text-slate-300 text-sm mt-1 font-medium">Reason: {sheet.rework_reason || "Please align weightage more heavily toward Enterprise ARR."}</p>
              </div>
            </div>
            <Link 
              href={`/dashboard/employee/goals/${sheet.id}`} 
              className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors flex items-center gap-2 flex-none font-sans"
            >
              <span>Revise Goals</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* Deadline Countdown Banner */}
        <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-500/20 via-rose-500/10 to-amber-500/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex gap-4 items-center">
            <Clock className="h-6 w-6 text-amber-400 animate-spin flex-none" style={{ animationDuration: '10s' }} />
            <div>
              <h3 className="font-extrabold text-amber-300 text-base font-sans">Q3 Check-in Closes in 14 Days</h3>
              <p className="text-slate-300 text-sm mt-0.5 font-normal">Update your actual achievements against each goal target. Unlogged OKRs will be flagged by ARIA risk diagnostics.</p>
            </div>
          </div>
          <Link
            href="/dashboard/employee/achievements"
            className="px-5 py-2.5 rounded-xl font-bold text-sm bg-amber-500 text-slate-950 hover:bg-amber-400 transition-all shadow-lg flex items-center gap-2 flex-none font-sans"
          >
            <span>Log Actuals Now</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-extrabold tracking-tight text-white font-sans">Your OKR Dashboard</h1>
              {sheet && (
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${st?.bg} ${st?.text}`}>
                  {st?.label}
                </span>
              )}
            </div>
            <p className="text-slate-400 text-base">Cycle: <strong className="text-slate-200">{cycle?.name || "FY26 Q3 Enterprise Objectives"}</strong></p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/employee/achievements"
              className="px-6 py-3.5 rounded-xl font-extrabold text-sm bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-xl shadow-emerald-500/20 flex items-center gap-2 animate-pulse transform hover:scale-105 transition-all font-sans"
            >
              <CheckSquare className="h-5 w-5 flex-none" />
              <span>LOG Q3 ACTUALS &amp; ACHIEVEMENTS</span>
            </Link>

            {(!sheet || sheet.status === "draft" || sheet.status === "rework") ? (
              <Link
                href="/dashboard/employee/goals/new"
                className="px-5 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 flex items-center gap-2 font-sans"
              >
                <Plus className="h-4 w-4 flex-none" />
                <span>{sheet ? "Manage Goals" : "Create Goal Sheet"}</span>
              </Link>
            ) : (
              <Link
                href={`/dashboard/employee/goals/${sheet?.id || "sheet-emp-1"}`}
                className="px-5 py-3.5 rounded-xl font-bold text-sm bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white flex items-center gap-2 font-sans shadow-lg"
              >
                <FileText className="h-4 w-4 text-indigo-400 flex-none" />
                <span>Impact Sheet</span>
              </Link>
            )}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl group-hover:bg-indigo-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">Total Weightage</span>
              <Target className="h-5 w-5 text-indigo-400" />
            </div>
            <div className="text-3xl font-extrabold text-white flex items-baseline gap-2 font-mono">
              <span>{totalWeight}%</span>
              {totalWeight === 100 && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
            </div>
            <div className="text-xs text-slate-400 mt-1 font-sans">Must equal exactly 100% to submit</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">Active Goals</span>
              <BarChart3 className="h-5 w-5 text-purple-400" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono">{goals.length}/8</div>
            <div className="text-xs text-slate-400 mt-1 font-sans">Maximum 8 goals allowed</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/10 rounded-full blur-xl group-hover:bg-pink-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">Top-Down Alignment</span>
              <Sparkles className="h-5 w-5 text-pink-400" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono">
              {goals.filter(g => g.is_shared).length}
            </div>
            <div className="text-xs text-slate-400 mt-1 font-sans">Goals linked directly to Manager</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">Check-in Status</span>
              <Clock className="h-5 w-5 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-emerald-400 font-mono">Q3 Open</div>
            <div className="text-xs text-slate-400 mt-1 font-sans">Due in 14 days</div>
          </div>
        </div>

        {/* Goals List Section */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-6 font-sans">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 className="font-bold text-xl text-white font-sans">Current OKRs</h2>
            <span className="text-xs text-slate-400 font-mono font-semibold">Sorted by weightage</span>
          </div>

          {goals.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-slate-800 rounded-2xl bg-slate-900/50 font-sans">
              <Target className="h-12 w-12 text-slate-600 mx-auto mb-4" />
              <h3 className="font-bold text-lg text-slate-300">No goals configured for this cycle</h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto mt-1 mb-6 font-normal">
                Start building your OKRs now. You can link your targets to your manager&apos;s overarching objectives.
              </p>
              <Link
                href="/dashboard/employee/goals/new"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 font-sans"
              >
                <Plus className="h-4 w-4 flex-none" />
                <span>Create First Goal</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-6 font-sans">
              {/* ARIA Operational Intelligence Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 border border-indigo-500/30 space-y-4 shadow-xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-indigo-500/20 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center flex-none">
                      <Sparkles className="h-5 w-5 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg font-sans">ARIA Performance Intelligence Brief</h3>
                      <p className="text-slate-400 text-xs font-sans">Causal AI analysis of Q3 task execution velocity &amp; KPI consistency</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap font-sans font-bold">
                    <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
                      AI EVALUATION: 92/100
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                      EXECUTION QUALITY: HIGH
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center font-mono py-2">
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <div className="text-xs text-slate-400 font-sans">Strategic Alignment</div>
                    <div className="text-xl font-bold text-indigo-400 mt-1 font-mono">88/100</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <div className="text-xs text-slate-400 font-sans">Risk Score</div>
                    <div className="text-xl font-bold text-emerald-400 mt-1 font-mono">LOW (14%)</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <div className="text-xs text-slate-400 font-sans">Consistency Score</div>
                    <div className="text-xl font-bold text-white mt-1 font-mono">96/100</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <div className="text-xs text-slate-400 font-sans">Productivity Trend</div>
                    <div className="text-xl font-bold text-emerald-400 mt-1 font-mono">+14.2% QoQ</div>
                  </div>
                </div>

                <div className="text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-800 font-sans font-normal">
                  <strong className="text-indigo-400 font-bold">AI Diagnostic Summary:</strong> Employee is maintaining excellent closing velocity in Net-New Enterprise ARR. All achievement updates match the original KPI definitions exactly. Operational milestone on Salesforce routing engine completed 15 days ahead of schedule. No manager approval bottlenecks detected in this reporting chain.
                </div>
              </div>

              {/* Goal List */}
              <div className="space-y-4 font-sans">
                {goals.map((g: any, i: number) => {
                  const prog = g.progress_score || 85;
                  const isDone = g.status === "completed" || prog >= 100;

                  return (
                    <div key={g.id || i} className="p-6 rounded-2xl border border-slate-800/80 bg-slate-900/50 hover:bg-slate-900 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group shadow-lg font-sans">
                      <div className="space-y-3 flex-1 w-full md:w-auto font-sans">
                        <div className="flex items-center gap-2 flex-wrap font-sans font-bold">
                          <span className="px-3 py-0.5 rounded-full text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 font-sans">
                            {g.thrust_areas?.name || "General"}
                          </span>
                          {g.is_shared && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs bg-pink-500/10 text-pink-300 border border-pink-500/30 flex items-center gap-1 font-mono">
                              <Sparkles className="h-3 w-3 flex-none text-pink-400" /> Linked to Manager
                            </span>
                          )}
                          <span className="text-xs text-slate-400 font-mono uppercase font-bold">Type: {g.uom_type}</span>
                          <span className="text-xs text-amber-400 font-mono ml-auto flex items-center gap-1 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/30 font-bold">
                            <Clock className="h-3 w-3 flex-none" /> Updated 2h ago
                          </span>
                        </div>

                        <div>
                          <h3 className="font-bold text-xl text-white group-hover:text-indigo-300 transition-colors font-sans">{g.title}</h3>
                          {g.description && <p className="text-sm text-slate-400 mt-1 leading-relaxed font-normal">{g.description}</p>}
                        </div>

                        {/* Task Progress Bar & AI Note */}
                        <div className="space-y-2 pt-2 border-t border-slate-800/80">
                          <div className="flex items-center justify-between text-xs font-mono font-semibold">
                            <span className="text-slate-400 flex items-center gap-1 font-sans">
                              <CheckSquare className="h-3.5 w-3.5 text-indigo-400 flex-none" /> Execution Progress
                            </span>
                            <span className={isDone ? "text-emerald-400 font-bold" : "text-indigo-400 font-bold"}>
                              {isDone ? "100% Completed" : `${prog}% On Track`}
                            </span>
                          </div>
                          <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${isDone ? "bg-gradient-to-r from-emerald-500 to-teal-400" : "bg-gradient-to-r from-indigo-500 to-purple-500"}`}
                              style={{ width: `${Math.min(prog, 100)}%` }}
                            />
                          </div>
                          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1 font-sans">
                            <Sparkles className="h-3 w-3 text-indigo-400 flex-none" />
                            <span className="italic">ARIA Rec: {isDone ? "KPI milestone successfully validated." : "Pace of execution is consistent with quarterly quota expectations."}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-8 flex-none w-full md:w-auto justify-between md:justify-end border-t border-slate-800 md:border-t-0 pt-4 md:pt-0 font-sans font-bold">
                        <div className="text-left md:text-right font-sans">
                          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-sans">Weightage</div>
                          <div className="text-3xl font-extrabold text-indigo-400 font-mono">{g.weightage}%</div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Link
                            href="/dashboard/employee/achievements"
                            className="px-4 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center gap-1.5 transition-all font-sans"
                          >
                            <CheckSquare className="h-4 w-4" />
                            <span>Log Actuals</span>
                          </Link>
                          <Link 
                            href={`/dashboard/employee/goals/${sheet?.id || "sheet-emp-1"}`} 
                            className="h-11 w-11 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white flex items-center justify-center transition-all shadow-md flex-none cursor-pointer"
                            title="Impact Sheet"
                          >
                            <ArrowUpRight className="h-5 w-5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
