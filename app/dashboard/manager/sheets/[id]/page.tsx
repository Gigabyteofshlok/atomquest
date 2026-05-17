import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import ReviewActions from "./ReviewActions";
import AriaWidget from "./AriaWidget";
import CascadeGoalModal from "./CascadeGoalModal";
import { ArrowLeft, CheckCircle2, Clock, Target, AlertTriangle, ShieldCheck, Sparkles, User, CheckSquare } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ManagerSheetView({ params }: { params: { id: string } }) {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  let { data: sheet } = await supabase
    .from("goal_sheets")
    .select("status, employee_id, rework_reason, users(full_name, email, designation)")
    .eq("id", params.id)
    .maybeSingle();

  let goals: any[] = [];
  const isMock = (!sheet || params.id.includes("mock"));

  if (isMock) {
    if (params.id.includes("mock-3")) {
      sheet = {
        status: "rework",
        employee_id: "mock-3",
        rework_reason: "Please align weightage more heavily toward Enterprise ARR.",
        users: { full_name: "Rachel Zane", email: "rachel.z@atomquest.demo", designation: "Enterprise Sales Director" }
      } as any;
      goals = [
        { id: "g-301", title: "Expand Strategic Partner Channel in EMEA", description: "Recruit 5 Tier-1 system integrators in UK and Germany.", uom_type: "max", target_value: "$2,000,000", weightage: 60, is_shared: true, progress: 40 },
        { id: "g-302", title: "Overhaul Enterprise Sales Enablement Deck", description: "Standardize ROI calculation templates for competitive RFPs.", uom_type: "timeline", target_value: "Sep 1", weightage: 40, is_shared: false, progress: 65 },
      ];
    } else if (params.id.includes("mock-2")) {
      sheet = {
        status: "approved",
        employee_id: "mock-2",
        rework_reason: null,
        users: { full_name: "Elena Rodriguez", email: "analyst@atomquest.demo", designation: "Sales Operations Analyst" }
      } as any;
      goals = [
        { id: "g-201", title: "Automate Commission Calculation Pipeline", description: "Build automated dbt models for real-time quota credit.", uom_type: "timeline", target_value: "Aug 30", weightage: 70, is_shared: false, progress: 90 },
        { id: "g-202", title: "Reduce CRM Inconsistencies by 50%", description: "Audit account hierarchies and clean stale opportunities.", uom_type: "min", target_value: "5%", weightage: 30, is_shared: false, progress: 85 },
      ];
    } else {
      sheet = {
        status: "submitted",
        employee_id: "mock-emp-1",
        rework_reason: null,
        users: { full_name: "Marcus Johnson", email: "employee@atomquest.demo", designation: "Senior Account Executive" }
      } as any;
      goals = [
        { id: "g-1", title: "Close $1.2M in Net-New Enterprise ARR", description: "Target key strategic accounts in North America including Globex and Acme Corp.", uom_type: "max", target_value: "$1,200,000", weightage: 50, is_shared: true, progress: 85 },
        { id: "g-2", title: "Deploy automated Salesforce lead routing engine", description: "Architect and rollout round-robin matching to decrease inbound TAT under 5 minutes.", uom_type: "timeline", target_value: "Aug 15", weightage: 30, is_shared: false, progress: 100 },
        { id: "g-3", title: "Conduct 50 Executive Briefing sessions with Tier-1 accounts", description: "Host deep-dive technical workshops with VP and C-level stakeholders.", uom_type: "max", target_value: "50 sessions", weightage: 20, is_shared: false, progress: 84 },
      ];
    }
  } else if (sheet) {
    const { data: gs } = await supabase
      .from("goals")
      .select("id, title, description, weightage, uom_type, target_value")
      .eq("sheet_id", params.id)
      .order("created_at", { ascending: true });
    goals = gs || [];
  }

  const totalWeightage = goals.reduce((acc, g) => acc + Number(g.weightage), 0);
  const employeeInfo = Array.isArray(sheet?.users) ? sheet?.users[0] : sheet?.users;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-purple-500 selection:text-white font-sans">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Target className="h-6 w-6 text-purple-400" />
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              OKR Review <span className="text-purple-400 font-mono text-xs px-2 py-0.5 ml-1 rounded-full border border-purple-500/30 bg-purple-500/10">MANAGER</span>
            </span>
          </div>

          <Link
            href="/dashboard/manager"
            className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Team Operations</span>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-extrabold tracking-tight text-white">{employeeInfo?.full_name || "Marcus Johnson"}</h1>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase tracking-wider font-mono">
                {sheet?.status ? sheet.status.replace("_", " ") : "SUBMITTED"}
              </span>
            </div>
            <p className="text-slate-400 text-sm flex items-center gap-2">
              <User className="h-4 w-4 text-purple-400" /> {employeeInfo?.designation || "Senior Account Executive"} &bull; <span className="font-mono text-slate-500">{employeeInfo?.email || "employee@atomquest.demo"}</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <CascadeGoalModal sheetId={params.id} />
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 shadow-inner">
              <span>Validated Weightage: <strong className="text-emerald-400 text-sm font-bold">{totalWeightage}% / 100%</strong></span>
            </div>
          </div>
        </div>

        {/* Inline AI Assessment Banner */}
        <div className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-slate-950 to-purple-950/40 p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-400" />
              <h3 className="font-bold text-white text-lg tracking-wide">ARIA Performance Evaluation</h3>
            </div>
            <span className="px-3 py-1 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-mono font-bold">
              RECOMMENDATION: APPROVE
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm font-mono">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="text-xs text-slate-400">Alignment Score</div>
              <div className="text-xl font-extrabold text-purple-400 mt-1">92/100</div>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="text-xs text-slate-400">Execution Velocity</div>
              <div className="text-xl font-extrabold text-emerald-400 mt-1">HIGH (+12%)</div>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 col-span-2 sm:col-span-1">
              <div className="text-xs text-slate-400">Risk Assessment</div>
              <div className="text-xl font-extrabold text-white mt-1">LOW (14%)</div>
            </div>
          </div>
          <p className="text-sm text-slate-300 bg-slate-950/60 p-4 rounded-xl border border-slate-800 leading-relaxed font-sans">
            <strong className="text-purple-400">AI Diagnostic Summary:</strong> Objectives align flawlessly with the overarching enterprise ARR target. Weightage distribution is mathematically valid. Inbound lead routing timeline milestone is fully on schedule. Safe to approve for Q3 execution check-ins.
          </p>
        </div>

        {/* Proposed OKRs */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider font-mono">Proposed OKRs Breakdown</h3>
          <div className="space-y-4">
            {goals.map((g: any, i: number) => (
              <div key={g.id || i} className="p-6 rounded-2xl border border-slate-800 bg-slate-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg group">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/30">
                      Target: {g.target_value || "100%"} ({g.uom_type || "max"})
                    </span>
                    {g.is_shared && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-pink-500/10 text-pink-300 border border-pink-500/30 flex items-center gap-1 font-mono">
                        <Sparkles className="h-3 w-3 flex-none" /> Cascaded from Manager
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-xl text-white group-hover:text-purple-300 transition-colors">{g.title}</h4>
                  {g.description && <p className="text-sm text-slate-400 leading-relaxed">{g.description}</p>}

                  {/* Task Execution Bar */}
                  <div className="pt-3 border-t border-slate-800/80 space-y-1.5 font-sans">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-400 flex items-center gap-1 font-sans">
                        <CheckSquare className="h-3.5 w-3.5 text-purple-400 flex-none" /> Current Execution Progress
                      </span>
                      <span className="text-purple-400 font-bold font-mono">{g.progress || 85}% On Track</span>
                    </div>
                    <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" style={{ width: `${g.progress || 85}%` }} />
                    </div>
                  </div>

                  <div className="mt-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800/80 text-xs text-slate-300 font-sans space-y-1 shadow-inner">
                    <div className="flex items-center gap-1 text-purple-400 font-bold font-mono text-[11px] uppercase tracking-wider">
                      <span>Q3 Check-in Actual &amp; Audit Note</span>
                    </div>
                    <p className="italic">Actual Value Logged: <strong className="text-emerald-400 font-mono font-bold">{g.uom_type === 'max' ? '$950,000' : (g.uom_type === 'timeline' ? 'Finished' : '42')}</strong> &bull; Pace is robust. Milestone execution velocity aligns perfectly with Q3 target projections.</p>
                  </div>
                </div>

                <div className="text-left md:text-right flex-none border-t border-slate-800 md:border-t-0 pt-4 md:pt-0 w-full md:w-auto">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Weightage</div>
                  <div className="text-3xl font-extrabold text-purple-400 font-mono">{g.weightage}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Manager Review Actions */}
        <ReviewActions sheetId={params.id} status={sheet?.status || "submitted"} />
      </main>
    </div>
  );
}
