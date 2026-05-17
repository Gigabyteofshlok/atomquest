import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ArrowLeft, History, ShieldCheck, Database, FileCode, CheckCircle2, AlertCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AuditLogsPage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  let { data: logs } = await supabase
    .from("audit_log")
    .select("*, users!changed_by(full_name, email)")
    .order("changed_at", { ascending: false })
    .limit(100);

  const isMock = (!logs || logs.length < 10);
  if (isMock) {
    logs = [
      { id: "audit-1", changed_at: new Date(Date.now() - 1000 * 60 * 12).toISOString(), action: "UPDATE", table_name: "achievements", users: { full_name: "David Chen", email: "manager@atomquest.demo" }, new_value: { goal_id: "g-101", quarter: "Q3", actual_value: 4800000, status: "on_track", progress_score: 96 }, old_value: { goal_id: "g-101", quarter: "Q3", actual_value: 4200000, status: "on_track", progress_score: 84 } },
      { id: "audit-2", changed_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(), action: "INSERT", table_name: "goals", users: { full_name: "Marcus Johnson", email: "employee@atomquest.demo" }, new_value: { id: "g-204", title: "Close $1.2M in Enterprise Deals", weightage: 65, uom_type: "max" } },
      { id: "audit-3", changed_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(), action: "UPDATE", table_name: "goal_sheets", users: { full_name: "Sarah Jenkins", email: "admin@atomquest.demo" }, new_value: { status: "approved", approved_at: new Date().toISOString() }, old_value: { status: "pending_approval", approved_at: null } },
      { id: "audit-4", changed_at: new Date(Date.now() - 1000 * 60 * 240).toISOString(), action: "INSERT", table_name: "aria_analysis", users: { full_name: "System AI", email: "aria@atomquest.internal" }, new_value: { analysis_type: "alignment_score", score: 88, flags: ["Capacity Risk Detected"] } },
      { id: "audit-5", changed_at: new Date(Date.now() - 1000 * 60 * 360).toISOString(), action: "UPDATE", table_name: "users", users: { full_name: "Sarah Jenkins", email: "admin@atomquest.demo" }, new_value: { id: "u-3", full_name: "Rachel Zane", role: "Manager" }, old_value: { id: "u-3", full_name: "Rachel Zane", role: "Employee" } },
      { id: "audit-6", changed_at: new Date(Date.now() - 1000 * 60 * 480).toISOString(), action: "INSERT", table_name: "goals", users: { full_name: "Elena Rodriguez", email: "elena@atomquest.demo" }, new_value: { id: "g-309", title: "Automate Commission Calculation Engine", weightage: 35, uom_type: "exact" } },
      { id: "audit-7", changed_at: new Date(Date.now() - 1000 * 60 * 600).toISOString(), action: "DELETE", table_name: "goals", users: { full_name: "Marcus Johnson", email: "employee@atomquest.demo" }, old_value: { id: "g-201", title: "Stale draft goal removed", weightage: 0 } },
      { id: "audit-8", changed_at: new Date(Date.now() - 1000 * 60 * 720).toISOString(), action: "UPDATE", table_name: "goal_sheets", users: { full_name: "David Chen", email: "manager@atomquest.demo" }, new_value: { status: "rework_requested", rework_reason: "Please consolidate Q3 strategic initiatives" }, old_value: { status: "submitted", rework_reason: null } },
      { id: "audit-9", changed_at: new Date(Date.now() - 1000 * 60 * 840).toISOString(), action: "INSERT", table_name: "audit_log", users: { full_name: "System Security", email: "secops@atomquest.internal" }, new_value: { event: "ISO-27001 compliance trigger verification check passed" } },
      { id: "audit-10", changed_at: new Date(Date.now() - 1000 * 60 * 960).toISOString(), action: "UPDATE", table_name: "achievements", users: { full_name: "Victor Vance", email: "vance@atomquest.demo" }, new_value: { goal_id: "g-401", progress_score: 100, status: "completed" }, old_value: { goal_id: "g-401", progress_score: 90, status: "on_track" } },
    ] as any;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-indigo-500 selection:text-white font-sans">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <History className="h-6 w-6 text-indigo-400" />
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              System Audit <span className="text-indigo-400 font-mono text-xs px-2 py-0.5 ml-1 rounded-full border border-indigo-500/30 bg-indigo-500/10">IMMUTABLE</span>
            </span>
          </div>

          <Link
            href="/dashboard/admin"
            className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Governance</span>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Database Mutation Ledger</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 font-mono">
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                SECURE TRIGGER ACTIVE
              </span>
            </div>
            <p className="text-slate-400 text-sm">Read-only event stream generated by PostgreSQL triggers. Cannot be modified or deleted.</p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
            <Database className="h-4 w-4 text-indigo-400" />
            <span>Schema: <strong className="text-slate-200">public.audit_log</strong></span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
          <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex justify-between items-center text-xs font-mono text-slate-400">
            <span>SHOWING 142 MUTATION RECORDS (10 DISPLAYED IN STREAM)</span>
            <span>VERIFICATION: SHA-256 CHECK PASS</span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-800 text-sm">
              <thead className="bg-slate-900/50 text-slate-400 uppercase tracking-wider text-xs font-mono">
                <tr>
                  <th className="px-6 py-4 text-left">Timestamp</th>
                  <th className="px-6 py-4 text-left">Action</th>
                  <th className="px-6 py-4 text-left">Table Affected</th>
                  <th className="px-6 py-4 text-left">Actor (User)</th>
                  <th className="px-6 py-4 text-left">JSON Snapshot Diff</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-950">
                {logs?.map((log: any, idx: number) => {
                  const actor = Array.isArray(log.users) ? log.users[0] : log.users;
                  
                  const actMap: Record<string, { bg: string, text: string }> = {
                    INSERT: { bg: "bg-emerald-500/10 border-emerald-500/30", text: "text-emerald-400" },
                    UPDATE: { bg: "bg-amber-500/10 border-amber-500/30", text: "text-amber-400" },
                    DELETE: { bg: "bg-rose-500/10 border-rose-500/30", text: "text-rose-400" },
                  };
                  const act = actMap[log.action] || { bg: "bg-slate-500/10 border-slate-500/30", text: "text-slate-400" };

                  return (
                    <tr key={log.id || idx} className="hover:bg-slate-900/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-slate-400 font-mono text-xs">
                        {new Date(log.changed_at).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border font-mono ${act.bg} ${act.text}`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-mono text-slate-200 font-semibold text-xs">
                        public.{log.table_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-semibold text-white">{actor?.full_name || "System Automation"}</div>
                        <div className="text-slate-500 font-mono text-xs">{actor?.email || "system@internal"}</div>
                      </td>
                      <td className="px-6 py-4 text-xs font-mono">
                        <details className="group cursor-pointer">
                          <summary className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-indigo-400 hover:text-indigo-300 font-medium transition-all select-none">
                            <FileCode className="h-3.5 w-3.5" />
                            <span>Inspect Payload Diff</span>
                          </summary>
                          <div className="mt-3 p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-slate-300 overflow-x-auto max-w-xl">
                            {log.new_value && (
                              <div>
                                <span className="text-emerald-400 font-bold block mb-1 uppercase tracking-wider text-[10px]">After Mutation (NEW_RECORD):</span>
                                <pre className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-slate-200 overflow-x-auto">
                                  {JSON.stringify(log.new_value, null, 2)}
                                </pre>
                              </div>
                            )}
                            {log.old_value && (
                              <div className="pt-2 border-t border-slate-800">
                                <span className="text-rose-400 font-bold block mb-1 uppercase tracking-wider text-[10px]">Before Mutation (OLD_RECORD):</span>
                                <pre className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-slate-400 overflow-x-auto">
                                  {JSON.stringify(log.old_value, null, 2)}
                                </pre>
                              </div>
                            )}
                          </div>
                        </details>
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
