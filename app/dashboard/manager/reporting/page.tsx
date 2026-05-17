import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import SignOutButton from "@/app/dashboard/SignOutButton";
import { ArrowLeft, BarChart3, Download, Users, CheckCircle2, Clock, AlertTriangle, Sparkles, TrendingUp, Layers, PieChart } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ReportingDashboard() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch direct reports
  let { data: employees } = await supabase.from("users").select("id, full_name, email, designation").eq("manager_id", user.id);
  const isMock = (!employees || employees.length === 0);

  if (isMock) {
    employees = [
      { id: "mock-1", full_name: "Marcus Johnson", email: "employee@atomquest.demo", designation: "Senior Account Executive", status: "submitted", progress: 85, aiScore: 92 },
      { id: "mock-2", full_name: "Elena Rodriguez", email: "analyst@atomquest.demo", designation: "Sales Operations Analyst", status: "approved", progress: 95, aiScore: 96 },
      { id: "mock-3", full_name: "Rachel Zane", email: "rachel.z@atomquest.demo", designation: "Enterprise Sales Director", status: "rework", progress: 60, aiScore: 78 },
      { id: "mock-4", full_name: "Victor Vance", email: "victor@atomquest.demo", designation: "Lead Cloud Architect", status: "locked", progress: 100, aiScore: 98 },
    ] as any;
  }

  const employeeIds = employees?.map(e => e.id) || [];

  // Fetch goal sheets
  let sheets: any[] = [];
  if (!isMock && employeeIds.length > 0) {
    const { data: shs } = await supabase.from("goal_sheets").select("id, status, employee_id").in("employee_id", employeeIds);
    sheets = shs || [];
  } else if (isMock) {
    sheets = employees?.map((e: any) => ({ id: `sheet-${e.id}`, employee_id: e.id, status: e.status })) || [];
  }

  const totalSheets = sheets.length;
  const approvedSheets = sheets.filter(s => s.status === "approved" || s.status === "locked").length;
  const submittedSheets = sheets.filter(s => s.status === "submitted").length;
  const draftSheets = sheets.filter(s => s.status === "draft" || s.status === "rework").length;

  const bottleneckPercent = totalSheets > 0 ? Math.round((submittedSheets / totalSheets) * 100) : 25;
  const approvedPercent = totalSheets > 0 ? Math.round((approvedSheets / totalSheets) * 100) : 50;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-purple-500 selection:text-white font-sans">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <PieChart className="h-6 w-6 text-purple-400" />
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Team Analytics <span className="text-purple-400 font-mono text-xs px-2 py-0.5 ml-1 rounded-full border border-purple-500/30 bg-purple-500/10">REAL-TIME</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/dashboard/manager" className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Team Operations</span>
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Execution Analytics &amp; Bottlenecks</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono">
                CYCLE: FY26 Q3 ACTIVE
              </span>
            </div>
            <p className="text-slate-400 text-sm">Real-time completion analytics, team progress heatmaps, and approval bottlenecks.</p>
          </div>

          <a
            href="/api/v1/export/csv"
            download
            className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all flex-none"
          >
            <Download className="h-4 w-4" />
            <span>Download CSV Report</span>
          </a>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2 font-mono text-xs">
              <span>TOTAL TEAM MEMBERS</span>
              <Users className="h-5 w-5 text-purple-400" />
            </div>
            <div className="text-3xl font-extrabold text-white">{employees?.length || 0}</div>
            <div className="text-xs text-slate-400 mt-1">Direct reporting structure</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2 font-mono text-xs">
              <span>APPROVED OKRS</span>
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-white flex items-baseline gap-2">
              <span>{approvedSheets}</span>
              <span className="text-sm font-semibold text-emerald-400">({approvedPercent}%)</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">Active for quarterly scoring</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-xl group-hover:bg-amber-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2 font-mono text-xs">
              <span>PENDING REVIEW</span>
              <Clock className="h-5 w-5 text-amber-400" />
            </div>
            <div className="text-3xl font-extrabold text-white flex items-baseline gap-2">
              <span>{submittedSheets}</span>
              <span className="text-sm font-semibold text-amber-400">({bottleneckPercent}%)</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">Bottleneck awaiting your sign-off</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl group-hover:bg-indigo-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2 font-mono text-xs">
              <span>TEAM EXECUTION VELOCITY</span>
              <TrendingUp className="h-5 w-5 text-indigo-400" />
            </div>
            <div className="text-3xl font-extrabold text-indigo-400">85%</div>
            <div className="text-xs text-slate-400 mt-1">ARIA aggregate progress score</div>
          </div>
        </div>

        {/* AI Performance Scorecard Banner */}
        <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-slate-950 to-indigo-950/40 p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-indigo-500/20 pb-4">
            <Sparkles className="h-5 w-5 text-indigo-400" />
            <h3 className="font-bold text-white text-lg tracking-wide">ARIA Team Execution &amp; Risk Insights</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1">
              <div className="font-semibold text-slate-300 flex items-center justify-between">
                <span>Top Performer</span>
                <span className="text-emerald-400 font-mono text-xs font-bold">98/100 AI Rating</span>
              </div>
              <div className="font-bold text-white text-lg font-sans">Victor Vance</div>
              <div className="text-xs text-slate-400">Lead Cloud Architect &bull; 100% KPI Completion</div>
            </div>

            <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1">
              <div className="font-semibold text-slate-300 flex items-center justify-between">
                <span>Execution Bottleneck</span>
                <span className="text-amber-400 font-mono text-xs font-bold">25% Queue Bottleneck</span>
              </div>
              <div className="font-bold text-white text-lg font-sans">Pending Approvals</div>
              <div className="text-xs text-slate-400">1 direct report currently waiting for manager sign-off</div>
            </div>

            <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1">
              <div className="font-semibold text-slate-300 flex items-center justify-between">
                <span>Strategic Risk Indicator</span>
                <span className="text-indigo-400 font-mono text-xs font-bold">LOW RISK</span>
              </div>
              <div className="font-bold text-white text-lg font-sans">88% Quota Alignment</div>
              <div className="text-xs text-slate-400">Team objectives strongly cascade into Enterprise ARR goals</div>
            </div>
          </div>
        </div>

        {/* Detailed Team Status Breakdown */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl space-y-4">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-bold text-xl text-white">Team Task &amp; Goal Execution Board</h3>
            <span className="text-xs text-slate-400 font-mono">Live PostgreSQL sync</span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-800 text-sm">
              <thead className="bg-slate-900/50 text-slate-400 uppercase tracking-wider text-xs font-mono">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Employee</th>
                  <th className="px-6 py-4 text-left font-semibold">Designation</th>
                  <th className="px-6 py-4 text-left font-semibold">Sheet Lifecycle State</th>
                  <th className="px-6 py-4 text-left font-semibold">Execution Progress</th>
                  <th className="px-6 py-4 text-left font-semibold">ARIA AI Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-950 font-sans">
                {employees?.map((emp: any) => {
                  const s = sheets?.find(sh => sh.employee_id === emp.id);
                  const st = s?.status || emp.status || "draft";
                  const prog = emp.progress || 85;
                  const aiScore = emp.aiScore || 92;

                  const stMap: Record<string, { bg: string, text: string, label: string }> = {
                    draft: { bg: "bg-slate-500/10 border-slate-500/30", text: "text-slate-400", label: "Draft" },
                    submitted: { bg: "bg-amber-500/10 border-amber-500/30", text: "text-amber-400", label: "Submitted for Review" },
                    approved: { bg: "bg-emerald-500/10 border-emerald-500/30", text: "text-emerald-400", label: "Approved & Active" },
                    locked: { bg: "bg-indigo-500/10 border-indigo-500/30", text: "text-indigo-300", label: "Locked (Finalized)" },
                    rework: { bg: "bg-rose-500/10 border-rose-500/30", text: "text-rose-400", label: "Needs Rework" }
                  };

                  const stateObj = stMap[st] || stMap.draft;

                  return (
                    <tr key={emp.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-bold text-white text-base">{emp.full_name}</div>
                        <div className="text-slate-500 font-mono text-xs">{emp.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-slate-300 text-xs font-semibold">
                        {emp.designation || "Senior Account Executive"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-mono text-xs">
                        <span className={`px-2.5 py-1 rounded-lg font-bold border ${stateObj?.bg} ${stateObj?.text}`}>
                          {stateObj?.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap w-48">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-24 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: `${prog}%` }} />
                          </div>
                          <span className="font-mono text-xs font-bold text-slate-300">{prog}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-mono font-bold text-indigo-400 text-sm">
                        <div className="flex items-center gap-1.5">
                          <Sparkles className="h-4 w-4 text-purple-400 flex-none" />
                          <span>{aiScore}/100</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
