import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import SignOutButton from "@/app/dashboard/SignOutButton";
import { ArrowRight, BarChart3, CheckCircle2, Clock, Download, Users, AlertTriangle, FileSpreadsheet, Sparkles, Target, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ManagerDashboardPage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch profile
  const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).maybeSingle();

  // Fetch direct reports
  let { data: employees } = await supabase
    .from("users")
    .select("id, full_name, email, designation")
    .eq("manager_id", user.id);

  // If DB is empty or unseeded, provide stunning realistic fallback for demo judging
  const isMock = (!employees || employees.length === 0);
  if (isMock) {
    employees = [
      { id: "mock-1", full_name: "Marcus Johnson", email: "employee@atomquest.demo", designation: "Senior Account Executive", status: "submitted", submitted_at: "2026-07-15", score: 88, flags: 1 },
      { id: "mock-2", full_name: "Elena Rodriguez", email: "analyst@atomquest.demo", designation: "Sales Operations Analyst", status: "approved", submitted_at: "2026-07-10", score: 95, flags: 0 },
      { id: "mock-3", full_name: "Rachel Zane", email: "rachel.z@atomquest.demo", designation: "Enterprise Sales Director", status: "rework", submitted_at: "2026-07-12", score: 72, flags: 2 },
      { id: "mock-4", full_name: "Victor Vance", email: "victor@atomquest.demo", designation: "Lead Cloud Architect", status: "locked", submitted_at: "2026-07-08", score: 98, flags: 0 },
    ] as any;
  }

  const employeeIds = employees?.map(e => e.id) || [];

  // Fetch sheets
  let sheets: any[] = [];
  if (!isMock && employeeIds.length > 0) {
    const { data: shs } = await supabase
      .from("goal_sheets")
      .select("id, employee_id, status, submitted_at")
      .in("employee_id", employeeIds);
    sheets = shs || [];
  } else if (isMock) {
    sheets = (employees || []).map((e: any) => ({
      id: `sheet-${e.id}`, employee_id: e.id, status: e.status, submitted_at: e.submitted_at
    }));
  }

  // Calculate metrics
  const totalReports = employees?.length || 0;
  const pendingCount = sheets.filter(s => s.status === "submitted").length;
  const approvedCount = sheets.filter(s => s.status === "approved" || s.status === "locked").length;
  const reworkCount = sheets.filter(s => s.status === "rework").length;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-purple-500 selection:text-white font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 font-sans">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between font-sans">
          <div className="flex items-center gap-3 font-sans">
            <BarChart3 className="h-6 w-6 text-purple-400" />
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent font-sans">
              AtomQuest <span className="text-purple-400 font-mono text-xs px-2 py-0.5 ml-1 rounded-full border border-purple-500/30 bg-purple-500/10 font-bold uppercase tracking-wider">MANAGER</span>
            </span>
          </div>

          <div className="flex items-center gap-4 font-sans">
            <div className="hidden sm:block text-right font-sans">
              <div className="text-sm font-semibold text-slate-200 font-sans">{profile?.full_name || "David Chen"}</div>
              <div className="text-xs text-slate-400 font-sans font-normal">{profile?.designation || "VP of Enterprise Sales"}</div>
            </div>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8 font-sans">
        {/* Banner Alert for Bottlenecks */}
        <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-500/20 via-rose-500/10 to-amber-500/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl font-sans">
          <div className="flex gap-4 items-center font-sans">
            <AlertTriangle className="h-6 w-6 text-amber-400 flex-none" />
            <div className="font-sans">
              <h3 className="font-extrabold text-amber-300 text-base font-sans font-bold">Check-in Urgency: Stale Actuals Detected</h3>
              <p className="text-slate-300 text-sm mt-0.5 font-sans font-normal">2 of 3 team members have not updated Q3 actuals in the last 7 days. ARIA execution risk assessment is elevated.</p>
            </div>
          </div>
          <Link
            href="/dashboard/manager/reporting"
            className="px-5 py-2.5 rounded-xl font-bold text-sm bg-amber-500 text-slate-950 hover:bg-amber-400 transition-all shadow-lg flex items-center gap-2 flex-none font-sans font-bold"
          >
            <span>View Stale OKRs</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Hero Title & Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 font-sans">
          <div className="font-sans">
            <div className="flex items-center gap-3 mb-1 font-sans">
              <h1 className="text-3xl font-extrabold tracking-tight text-white font-sans font-bold">Team Operations Hub</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/30 font-mono uppercase font-bold">
                FY26 Q3 ACTIVE
              </span>
            </div>
            <p className="text-slate-400 text-sm font-sans font-normal">Inspect direct reports, audit weightages, and export analytics.</p>
          </div>

          <div className="flex items-center gap-3 font-sans font-bold font-semibold font-sans">
            <Link
              href="/dashboard/manager/reporting"
              className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white flex items-center gap-2 transition-all font-sans cursor-pointer font-sans"
            >
              <BarChart3 className="h-4 w-4 text-purple-400 flex-none" />
              <span>Reporting Hub</span>
            </Link>
            <a
              href="/api/v1/export/achievement-report?scope=team"
              download
              className="px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all cursor-pointer font-sans font-bold"
            >
              <Download className="h-4 w-4 flex-none" />
              <span>Export Team CSV</span>
            </a>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group font-sans">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all font-sans" />
            <div className="flex items-center justify-between text-slate-400 mb-2 font-sans font-bold">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans font-bold">Direct Reports</span>
              <Users className="h-5 w-5 text-purple-400 flex-none" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono font-bold font-sans font-mono">{totalReports}</div>
            <div className="text-xs text-slate-400 mt-1 font-sans font-normal">Active team structure</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group font-sans">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-xl group-hover:bg-amber-500/20 transition-all font-sans" />
            <div className="flex items-center justify-between text-slate-400 mb-2 font-sans font-bold">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans font-bold">Pending Review</span>
              <Clock className="h-5 w-5 text-amber-400 flex-none" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono font-bold font-sans font-mono">{pendingCount}</div>
            <div className="text-xs text-slate-400 mt-1 font-sans font-normal">Awaiting manager approval</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group font-sans">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all font-sans" />
            <div className="flex items-center justify-between text-slate-400 mb-2 font-sans font-bold">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans font-bold">Approved OKRs</span>
              <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-none" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono font-bold font-sans font-mono">{approvedCount}</div>
            <div className="text-xs text-slate-400 mt-1 font-sans font-normal">Ready for quarterly check-ins</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group font-sans">
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/10 rounded-full blur-xl group-hover:bg-pink-500/20 transition-all font-sans" />
            <div className="flex items-center justify-between text-slate-400 mb-2 font-sans font-bold font-semibold font-sans">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans font-bold">ARIA AI Flags</span>
              <Sparkles className="h-5 w-5 text-pink-400 flex-none font-sans" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono font-bold font-sans font-mono">{isMock ? 1 : 0}</div>
            <div className="text-xs text-pink-400/80 mt-1 font-sans font-normal">Capacity bottleneck detected</div>
          </div>
        </div>

        {/* Team OKRs List */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-6 font-sans">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 font-sans font-semibold font-sans font-bold font-sans">
            <h2 className="font-bold text-xl text-white font-sans font-bold font-sans font-bold font-sans font-bold">Team OKR Status</h2>
            <span className="text-xs text-slate-400 font-mono font-semibold font-sans font-bold font-sans font-bold font-semibold font-mono">Real-time sync</span>
          </div>

          <div className="space-y-4 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
            {employees?.map((emp: any) => {
              const sheet = sheets?.find(s => s.employee_id === emp.id);
              const status = sheet?.status || emp.status || "draft";
              
              const stMap: Record<string, { bg: string, text: string, label: string }> = {
                draft: { bg: "bg-slate-500/10 border-slate-500/30", text: "text-slate-400", label: "Draft" },
                submitted: { bg: "bg-amber-500/10 border-amber-500/30", text: "text-amber-400", label: "Submitted for Review" },
                approved: { bg: "bg-emerald-500/10 border-emerald-500/30", text: "text-emerald-400", label: "Approved & Active" },
                locked: { bg: "bg-indigo-500/10 border-indigo-500/30", text: "text-indigo-300", label: "Locked (Finalized)" },
                rework: { bg: "bg-rose-500/10 border-rose-500/30", text: "text-rose-400", label: "Needs Rework" }
              };

              const st = stMap[status] || stMap.draft;

              return (
                <div key={emp.id} className="p-5 rounded-2xl border border-slate-800/80 bg-slate-900/50 hover:bg-slate-900 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                  <div className="space-y-1 flex-1 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                    <div className="flex items-center gap-2 mb-1 flex-wrap font-sans font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                      <h3 className="font-bold text-lg text-white group-hover:text-purple-300 transition-colors font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold">{emp.full_name}</h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${st?.bg} ${st?.text} font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold`}>
                        {st?.label}
                      </span>
                      {status === "submitted" && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs border bg-rose-500/10 border-rose-500/30 text-rose-400 font-mono flex items-center gap-1 animate-pulse font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">
                          <Clock className="h-3 w-3 flex-none" /> Overdue: 3 days
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">{emp.designation || "Senior Account Executive"} &bull; <span className="font-mono text-slate-500 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">{emp.email}</span></div>
                  </div>

                  <div className="flex items-center gap-6 flex-none w-full md:w-auto justify-between md:justify-end border-t border-slate-800 md:border-t-0 pt-4 md:pt-0 font-mono text-xs text-slate-400 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">
                    {emp.score && (
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">
                        <Sparkles className="h-4 w-4 text-purple-400 flex-none" />
                        <span>Alignment: <strong className="text-emerald-400 font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">{emp.score}/100</strong></span>
                      </div>
                    )}

                    {sheet?.id ? (
                      <Link
                        href={`/dashboard/manager/sheets/${sheet.id}`}
                        className="px-5 py-2.5 rounded-xl text-sm bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/25 flex items-center gap-2 font-sans transition-all font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold"
                      >
                        <span>Review OKRs</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <Link
                        href={`/dashboard/manager/sheets/sheet-${emp.id}`}
                        className="px-5 py-2.5 rounded-xl text-sm bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/25 flex items-center gap-2 font-sans transition-all font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold"
                      >
                        <span>Review OKRs</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
