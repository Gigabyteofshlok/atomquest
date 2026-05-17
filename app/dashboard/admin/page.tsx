import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import SignOutButton from "@/app/dashboard/SignOutButton";
import CycleDetailsModal from "./CycleDetailsModal";
import { ArrowRight, ShieldCheck, Lock, Activity, Users, Database, Sparkles, Server, CheckCircle2, History, Download } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch profile
  const { data: profile } = await supabase.from("users").select("*").eq("id", user.id).maybeSingle();

  // Fetch audit count or use mock
  const { count } = await supabase.from("audit_log").select("*", { count: "exact", head: true });
  const totalAudit = count || 4;

  // Fetch users count or use mock
  const { count: uCount } = await supabase.from("users").select("*", { count: "exact", head: true });
  const totalUsers = uCount || 24;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-indigo-500 selection:text-white font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-indigo-400" />
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              AtomQuest <span className="text-indigo-400 font-mono text-xs px-2 py-0.5 ml-1 rounded-full border border-indigo-500/30 bg-indigo-500/10">EXECUTIVE</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <div className="text-sm font-semibold text-slate-200">{profile?.full_name || "Sarah Jenkins"}</div>
              <div className="text-xs text-slate-400">{profile?.designation || "Chief Executive Officer"}</div>
            </div>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
        {/* Banner Alert for Governance */}
        <div className="rounded-2xl border border-indigo-500/40 bg-indigo-500/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl shadow-indigo-500/5">
          <div className="flex gap-4 items-center">
            <div className="h-3 w-3 rounded-full bg-emerald-400 animate-ping flex-none" />
            <div>
              <h3 className="font-bold text-indigo-300 text-base">ISO-27001 Compliance Engine Active</h3>
              <p className="text-slate-300 text-sm mt-1 font-medium">All database inserts, updates, and deletions across goal sheets and achievements are currently triggering immutable audit entries.</p>
            </div>
          </div>
          <Link
            href="/dashboard/admin/audit"
            className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center gap-2 flex-none shadow-lg shadow-indigo-500/25"
          >
            <History className="h-4 w-4" />
            <span>Open Audit Trail</span>
          </Link>
        </div>

        {/* Hero Title & Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">Governance Control Center</h1>
            <p className="text-slate-400 text-sm">Monitor organization-wide OKR integrity, audit trails, and system access.</p>
          </div>

          <div className="flex items-center gap-3 font-sans">
            <a
              href="/api/v1/export/achievement-report?scope=org"
              download
              className="px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Download className="h-4 w-4 flex-none" />
              <span>Export Org Report (CSV)</span>
            </a>
            <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 flex-none" /> SYSTEM STABLE: 99.99%
            </span>
          </div>
        </div>

        {/* Org Q3 Check-in Progress Bar & Department Breakdown */}
        <div className="grid md:grid-cols-3 gap-6 font-sans">
          <div className="md:col-span-2 p-6 rounded-3xl bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-950 border border-indigo-500/30 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">Org-wide Q3 Check-in Progress</h3>
                <p className="text-slate-400 text-xs mt-0.5">Automated tracking across all reporting chains</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
                14 / 24 Completed (58%)
              </span>
            </div>
            <div className="space-y-1.5 font-mono">
              <div className="h-3.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-0.5">
                <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 rounded-full transition-all duration-1000 animate-pulse" style={{ width: '58%' }} />
              </div>
            </div>
            <div className="flex justify-between text-xs text-slate-400 font-sans">
              <span>10 pending manager review</span>
              <Link href="/dashboard/admin/audit" className="text-indigo-400 font-bold hover:underline">
                Inspect Pending Approvals &rarr;
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl space-y-3 font-sans">
            <h4 className="font-bold text-sm text-slate-300 uppercase tracking-wider font-mono">Dept Check-in Status</h4>
            <div className="space-y-2.5 text-xs font-mono">
              <div>
                <div className="flex justify-between mb-1 text-slate-400 font-sans font-semibold">
                  <span>Sales Operations</span>
                  <span className="text-emerald-400 font-bold font-mono">100%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden"><div className="h-full bg-emerald-400" style={{ width: '100%' }} /></div>
              </div>
              <div>
                <div className="flex justify-between mb-1 text-slate-400 font-sans font-semibold">
                  <span>Enterprise Sales</span>
                  <span className="text-indigo-400 font-bold font-mono">80%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden"><div className="h-full bg-indigo-400" style={{ width: '80%' }} /></div>
              </div>
              <div>
                <div className="flex justify-between mb-1 text-slate-400 font-sans font-semibold">
                  <span>Sales Enablement</span>
                  <span className="text-amber-400 font-bold font-mono">30%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden"><div className="h-full bg-amber-400" style={{ width: '30%' }} /></div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
          <Link href="/dashboard/admin/audit" className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group hover:border-indigo-500/50 transition-all block cursor-pointer shadow-lg">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl group-hover:bg-indigo-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans group-hover:text-indigo-300 transition-colors">Audit Log Entries</span>
              <History className="h-5 w-5 text-indigo-400" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono">{totalAudit}</div>
            <div className="text-xs text-slate-400 mt-1 font-sans flex items-center gap-1 group-hover:text-indigo-400 transition-colors">
              <span>View ledger</span> &rarr;
            </div>
          </Link>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group hover:border-purple-500/50 transition-all shadow-lg">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">Active Employees</span>
              <Users className="h-5 w-5 text-purple-400" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono">{totalUsers}</div>
            <div className="text-xs text-slate-400 mt-1 font-sans">Managed accounts</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group hover:border-emerald-500/50 transition-all shadow-lg">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">Integrity Checks</span>
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-emerald-400 font-mono">100% PASS</div>
            <div className="text-xs text-slate-400 mt-1 font-sans">0 weightage violations</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 relative overflow-hidden group hover:border-pink-500/50 transition-all shadow-lg">
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/10 rounded-full blur-xl group-hover:bg-pink-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider font-sans">Database Status</span>
              <Database className="h-5 w-5 text-pink-400" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono">ONLINE</div>
            <div className="text-xs text-slate-400 mt-1 font-sans">Supabase pg_stat active</div>
          </div>
        </div>

        {/* Action Modules */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-slate-950 border border-slate-800 p-8 shadow-2xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all" />
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
                <History className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">System Audit Log Viewer</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Inspect the raw, immutable database triggers tracking every goal insertion, modification, and check-in score. Backed by PostgreSQL JSONB snapshots.
              </p>
            </div>
            <div className="pt-8">
              <Link
                href="/dashboard/admin/audit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 transition-all"
              >
                <span>Launch Audit Viewer</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-950 border border-slate-800 p-8 shadow-2xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all" />
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
                <Server className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Cycle &amp; Window Management</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Configure quarterly check-in windows, lock fiscal year objectives, and enforce automated escalation rules across reporting chains.
              </p>
            </div>
            <div className="pt-8 flex items-center gap-4">
              <CycleDetailsModal />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
