import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import MetricsBar from "./MetricsBar";
import { 
  Shield, 
  ArrowRight, 
  Check, 
  Target, 
  BarChart, 
  Sparkles, 
  Lock, 
  Users, 
  TrendingUp,
  Activity
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-100 font-sans antialiased relative overflow-hidden selection:bg-purple-500 selection:text-white">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] bg-gradient-to-tr from-purple-900/20 via-indigo-900/15 to-transparent blur-[160px] pointer-events-none -z-10" />

      {/* --- NAVBAR --- */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0a0a0f]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-white font-sans">
              AtomQuest
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="px-6 py-2.5 rounded-xl font-bold text-sm border border-white text-white hover:bg-white hover:text-slate-950 transition-all flex items-center gap-2 shadow-lg"
            >
              <span>Login &rarr;</span>
            </Link>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="min-h-[calc(100vh-80px)] flex flex-col justify-center items-center text-center px-6 py-20 max-w-6xl mx-auto space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500 text-white text-xs font-mono font-bold tracking-wider uppercase shadow-xl shadow-purple-500/20 animate-fade-in">
          <span>✦ ARIA-Powered Enterprise OKR Intelligence</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white leading-[1.08] max-w-5xl mx-auto">
          Goals That Execute.<br />Intelligence That Governs.
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-normal leading-relaxed">
          AtomQuest transforms static goal-setting into a live organizational execution intelligence platform — powered by ARIA, built for enterprise.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md pt-4 font-sans font-bold">
          <Link 
            href="/login" 
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-2xl shadow-purple-500/30 transition-all flex items-center justify-center gap-2 group"
          >
            <span>Access Platform &rarr;</span>
          </Link>
          <a 
            href="#demo-credentials" 
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base border border-slate-700 bg-slate-900/50 hover:bg-slate-800 hover:border-slate-600 text-slate-300 transition-all flex items-center justify-center gap-2"
          >
            <span>View Demo Credentials &darr;</span>
          </a>
        </div>

        {/* Three trust badges inline below buttons */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 pt-12 text-sm font-semibold text-slate-300 font-sans">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 flex-none">
              <Check className="h-3 w-3" />
            </div>
            <span>ISO-27001 Compliant Audit Trail</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-none">
              <Check className="h-3 w-3" />
            </div>
            <span>PostgreSQL Immutable Governance</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 flex-none">
              <Check className="h-3 w-3" />
            </div>
            <span>Real-time ARIA Execution Scoring</span>
          </div>
        </div>
      </section>

      {/* --- METRICS BAR --- */}
      <MetricsBar />

      {/* --- HOW IT WORKS (3 columns) --- */}
      <section className="py-28 px-6 max-w-7xl mx-auto space-y-16 font-sans">
        <div className="text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            The Execution Intelligence Loop
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A cohesive operational flow synchronizing every tier of enterprise leadership.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Column 1 */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-purple-500/50 transition-all shadow-xl">
            <div className="h-14 w-14 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shadow-lg shadow-purple-500/10">
              <Target className="h-7 w-7" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 font-mono text-xs font-bold uppercase tracking-wider border border-purple-500/30">
              Employee
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">Set &amp; Track Goals</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Create weighted OKRs, log quarterly actuals, and receive live ARIA performance scores.
            </p>
          </div>

          {/* Column 2 */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-indigo-500/50 transition-all shadow-xl">
            <div className="h-14 w-14 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-lg shadow-indigo-500/10">
              <BarChart className="h-7 w-7" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs font-bold uppercase tracking-wider border border-indigo-500/30">
              Manager
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">Review &amp; Govern</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Get AI-powered approval briefs, cascade objectives to teams, and detect execution bottlenecks before they become failures.
            </p>
          </div>

          {/* Column 3 */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-emerald-500/50 transition-all shadow-xl">
            <div className="h-14 w-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
              <Shield className="h-7 w-7" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 font-mono text-xs font-bold uppercase tracking-wider border border-emerald-500/30">
              Executive
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">Oversee &amp; Audit</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              See org-wide execution health, immutable audit trails, and ARIA strategic risk indicators in real time.
            </p>
          </div>
        </div>
      </section>

      {/* --- ARIA FEATURE CARD (purple border, dark bg) --- */}
      <section className="py-16 px-6 max-w-7xl mx-auto font-sans">
        <div className="rounded-3xl border-2 border-purple-500/60 bg-[#0f0f17] p-8 md:p-12 shadow-2xl shadow-purple-500/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px] pointer-events-none" />

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs font-bold uppercase tracking-wider border border-purple-500/40">
                <Sparkles className="h-4 w-4 text-purple-400 animate-spin" />
                <span>Proprietary Causal Architecture</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                ARIA — Adversarial Reasoning &amp; Insight Architecture
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                The intelligence layer that separates AtomQuest from every OKR tool. ARIA evaluates goal difficulty, detects capacity conflicts, predicts year-end outcomes, and attributes achievement variance to individual vs systemic causes — in real time.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl space-y-1">
                <div className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">Alignment Score</div>
                <div className="text-4xl font-extrabold text-emerald-400 font-mono tracking-tight">88/100</div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl space-y-1">
                <div className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">Difficulty Score</div>
                <div className="text-4xl font-extrabold text-purple-400 font-mono tracking-tight">92/100</div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl space-y-1">
                <div className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">Risk Assessment</div>
                <div className="text-4xl font-extrabold text-white font-mono tracking-tight">LOW 14%</div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl space-y-1">
                <div className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">Execution Velocity</div>
                <div className="text-4xl font-extrabold text-indigo-400 font-mono tracking-tight">HIGH +12%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- DEMO CREDENTIALS SECTION --- */}
      <section id="demo-credentials" className="py-28 px-6 max-w-7xl mx-auto border-t border-slate-800/80 font-sans">
        <div className="text-center space-y-3 mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Explore All Three Role Journeys
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed font-normal">
            Use these credentials during evaluation to experience the complete platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          {/* Card 1 — EMPLOYEE */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8 shadow-2xl flex flex-col justify-between space-y-6 hover:border-blue-500/50 transition-all relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="inline-block px-3 py-1 rounded-full bg-blue-500 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-lg">
                EMPLOYEE
              </div>
              <h3 className="text-3xl font-bold text-white tracking-tight">Marcus Johnson</h3>
              <p className="text-slate-300 text-sm italic leading-relaxed">
                &ldquo;Log Q3 actuals, view ARIA scores, track goal execution progress&rdquo;
              </p>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs space-y-2 shadow-inner">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-semibold">Email:</span>
                  <span className="text-blue-300 font-bold selection:bg-blue-500 selection:text-white">employee@atomquest.demo</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-800/80 pt-2">
                  <span className="text-slate-500 font-semibold">Password:</span>
                  <span className="text-blue-300 font-bold selection:bg-blue-500 selection:text-white">Employee@123</span>
                </div>
              </div>
            </div>
            <div className="pt-2 relative z-10 font-sans font-bold">
              <Link 
                href="/login"
                className="w-full py-3.5 px-5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-500 text-white shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Login as Employee &rarr;</span>
              </Link>
            </div>
          </div>

          {/* Card 2 — MANAGER */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8 shadow-2xl flex flex-col justify-between space-y-6 hover:border-purple-500/50 transition-all relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="inline-block px-3 py-1 rounded-full bg-purple-600 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-lg">
                MANAGER
              </div>
              <h3 className="text-3xl font-bold text-white tracking-tight">David Chen</h3>
              <p className="text-slate-300 text-sm italic leading-relaxed">
                &ldquo;Approve OKRs, cascade goals to team, view execution analytics and bottlenecks&rdquo;
              </p>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs space-y-2 shadow-inner">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-semibold">Email:</span>
                  <span className="text-purple-300 font-bold selection:bg-purple-500 selection:text-white">manager@atomquest.demo</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-800/80 pt-2">
                  <span className="text-slate-500 font-semibold">Password:</span>
                  <span className="text-purple-300 font-bold selection:bg-purple-500 selection:text-white">Manager@123</span>
                </div>
              </div>
            </div>
            <div className="pt-2 relative z-10 font-sans font-bold">
              <Link 
                href="/login"
                className="w-full py-3.5 px-5 rounded-xl font-bold text-sm bg-purple-600 hover:bg-purple-500 text-white shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Login as Manager &rarr;</span>
              </Link>
            </div>
          </div>

          {/* Card 3 — EXECUTIVE */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8 shadow-2xl flex flex-col justify-between space-y-6 hover:border-amber-500/50 transition-all relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="inline-block px-3 py-1 rounded-full bg-amber-600 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-lg">
                EXECUTIVE
              </div>
              <h3 className="text-3xl font-bold text-white tracking-tight">Sarah Jenkins</h3>
              <p className="text-slate-300 text-sm italic leading-relaxed">
                &ldquo;Governance center, immutable audit ledger, org-wide execution oversight&rdquo;
              </p>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs space-y-2 shadow-inner">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-semibold">Email:</span>
                  <span className="text-amber-300 font-bold selection:bg-amber-500 selection:text-white">admin@atomquest.demo</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-800/80 pt-2">
                  <span className="text-slate-500 font-semibold">Password:</span>
                  <span className="text-amber-300 font-bold selection:bg-amber-500 selection:text-white">Admin@123</span>
                </div>
              </div>
            </div>
            <div className="pt-2 relative z-10 font-sans font-bold">
              <Link 
                href="/login"
                className="w-full py-3.5 px-5 rounded-xl font-bold text-sm bg-amber-600 hover:bg-amber-500 text-white shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Login as Executive &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 px-6 border-t border-slate-800 bg-[#0a0a0f] text-sm text-slate-500 font-sans">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>AtomQuest &copy; 2026 &mdash; AtomQuest Hackathon 1.0</div>
          <div className="font-semibold text-purple-400 flex items-center gap-1.5 font-mono">
            <Sparkles className="h-3.5 w-3.5 animate-spin" /> Powered by ARIA Intelligence
          </div>
          <div>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors font-bold underline underline-offset-4"
            >
              GitHub Repository
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
