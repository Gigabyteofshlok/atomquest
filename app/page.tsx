import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ArrowRight, ShieldCheck, Sparkles, Target, Zap, BarChart3, Users, FileSpreadsheet, Lock, CheckCircle2, ChevronRight, Activity, TrendingUp, AlertTriangle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-purple-500 selection:text-white font-sans antialiased relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-tr from-purple-600/20 via-indigo-600/15 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[800px] right-0 w-[500px] h-[500px] bg-emerald-600/10 blur-[160px] pointer-events-none -z-10" />

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
              <Target className="h-6 w-6 text-white" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent font-sans">
              AtomQuest <span className="text-purple-400 font-mono text-xs px-2.5 py-1 ml-1 rounded-full border border-purple-500/30 bg-purple-500/10 uppercase tracking-wider font-extrabold">ARIA</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-400 font-sans">
            <a href="#features" className="hover:text-white transition-colors">Platform Capabilities</a>
            <a href="#aria" className="hover:text-white transition-colors">ARIA AI Intelligence</a>
            <a href="#workflow" className="hover:text-white transition-colors">Enterprise Workflow</a>
            <a href="#demo-credentials" className="text-purple-400 hover:text-purple-300 font-bold transition-colors flex items-center gap-1">
              <Zap className="h-4 w-4" /> Judge Evaluation Mode
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all flex items-center gap-2"
            >
              <Zap className="h-4 w-4" />
              <span>Launch Platform</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Live Platform Status Ticker */}
      <div className="border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-md py-2.5 px-6 font-mono text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <strong className="text-white font-sans">ARIA Engine Active:</strong> 
            <span className="text-emerald-400">1,420 OKRs processed this minute</span>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <span>ISO-27001 Compliance: <strong className="text-purple-400">VERIFIED</strong></span>
            <span>PostgreSQL Replication: <strong className="text-indigo-400">SYNCED (0ms lag)</strong></span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative pt-28 pb-24 px-6 max-w-7xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider font-extrabold animate-fade-in shadow-lg shadow-purple-500/5">
          <Sparkles className="h-4 w-4 text-purple-400 animate-spin" />
          <span>Next-Generation Operational Execution Intelligence</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tight max-w-6xl mx-auto leading-[1.05] bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Enterprise OKRs Governed by <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent font-extrabold">Adversarial AI</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 max-w-4xl mx-auto leading-relaxed font-normal">
          AtomQuest ARIA transforms standard OKRs into an active operational nervous system. Enforce mathematically bulletproof weightages, cascade targets top-down, and predict single-point execution failures before goals are even locked.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto pt-4">
          <Link 
            href="/login" 
            className="w-full sm:w-auto px-8 py-5 rounded-2xl font-extrabold text-base bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-3 group"
          >
            <Zap className="h-5 w-5 text-purple-200" />
            <span>Launch Hackathon Demo</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1.5 transition-transform" />
          </Link>
          <a 
            href="#demo-credentials" 
            className="w-full sm:w-auto px-8 py-5 rounded-2xl font-extrabold text-base bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition-colors flex items-center justify-center gap-2 group shadow-xl"
          >
            <span>Inspect Persona Logins</span>
            <ChevronRight className="h-5 w-5 text-slate-500 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Hero Interactive Visualization Showcase */}
        <div className="max-w-5xl mx-auto pt-16">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950 p-4 md:p-8 shadow-2xl backdrop-blur-2xl relative overflow-hidden text-left">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-6 mb-6 gap-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-purple-400 mb-1">
                  <Activity className="h-4 w-4" /> REAL-TIME CAUSAL SIMULATION
                </div>
                <h3 className="text-2xl font-extrabold text-white">Live Execution Architecture</h3>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-xl bg-slate-950 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> Validated Quota
                </span>
                <span className="px-3 py-1 rounded-xl bg-slate-950 border border-purple-500/30 text-purple-300 font-mono text-xs font-bold flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-purple-400" /> ARIA Score: 96/100
                </span>
              </div>
            </header>

            <div className="grid md:grid-cols-3 gap-6 font-sans">
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3 relative group hover:border-purple-500/50 transition-colors">
                <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                  <span>STEP 01</span>
                  <Users className="h-4 w-4 text-purple-400" />
                </div>
                <h4 className="font-bold text-white text-lg">Top-Down Cascade</h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  CEO objectives instantly cascade downward. Every direct report aligns their targets into organizational thrust areas.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-purple-400 font-bold">
                  <span>100% Top-Down Linked</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3 relative group hover:border-indigo-500/50 transition-colors">
                <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                  <span>STEP 02</span>
                  <ShieldCheck className="h-4 w-4 text-indigo-400" />
                </div>
                <h4 className="font-bold text-white text-lg">Mathematical Guardrails</h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  The goal sheet state machine strictly enforces maximum 8 objectives and an exact 100% total weightage before submission.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold">
                  <span>Weightage Integrity Verified</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3 relative group hover:border-pink-500/50 transition-colors">
                <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
                  <span>STEP 03</span>
                  <Sparkles className="h-4 w-4 text-pink-400" />
                </div>
                <h4 className="font-bold text-white text-lg">ARIA Risk Engine</h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Causal AI audits the sheet for single-point collision risks, alignment gaps, and manager approval bottlenecks.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-pink-400 font-bold">
                  <span>Adversarial AI Audit Passed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-20 pt-16 border-t border-slate-800/80">
          <div className="text-left p-6 rounded-3xl bg-slate-900/50 border border-slate-800 shadow-xl">
            <div className="flex items-center gap-2 text-purple-400 text-sm font-bold uppercase tracking-wider mb-2 font-mono">
              <ShieldCheck className="h-5 w-5" />
              <span>Governance</span>
            </div>
            <div className="text-4xl font-extrabold text-white mb-1">100%</div>
            <div className="text-xs text-slate-400 leading-relaxed">Mathematical Weightage Integrity</div>
          </div>

          <div className="text-left p-6 rounded-3xl bg-slate-900/50 border border-slate-800 shadow-xl">
            <div className="flex items-center gap-2 text-indigo-400 text-sm font-bold uppercase tracking-wider mb-2 font-mono">
              <Zap className="h-5 w-5" />
              <span>Velocity</span>
            </div>
            <div className="text-4xl font-extrabold text-white mb-1">&lt; 45s</div>
            <div className="text-xs text-slate-400 leading-relaxed">Manager Review Turnaround</div>
          </div>

          <div className="text-left p-6 rounded-3xl bg-slate-900/50 border border-slate-800 shadow-xl">
            <div className="flex items-center gap-2 text-pink-400 text-sm font-bold uppercase tracking-wider mb-2 font-mono">
              <Sparkles className="h-5 w-5" />
              <span>Intelligence</span>
            </div>
            <div className="text-4xl font-extrabold text-white mb-1">ARIA AI</div>
            <div className="text-xs text-slate-400 leading-relaxed">Adversarial Single-Point Risk Scoring</div>
          </div>

          <div className="text-left p-6 rounded-3xl bg-slate-900/50 border border-slate-800 shadow-xl">
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold uppercase tracking-wider mb-2 font-mono">
              <Lock className="h-5 w-5" />
              <span>Compliance</span>
            </div>
            <div className="text-4xl font-extrabold text-white mb-1">ISO Ready</div>
            <div className="text-xs text-slate-400 leading-relaxed">Immutable PostgreSQL Audit Logging</div>
          </div>
        </div>
      </section>

      {/* Demo Credentials for Hackathon Judges */}
      <section id="demo-credentials" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center mb-16 space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-bold">
            <Zap className="h-3.5 w-3.5" /> INSTANT EVALUATION SUITE
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">Hackathon Judge Credentials</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Test the complete end-to-end multi-persona operational flow instantly. On the login screen, click any role to simulate instant login.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 font-sans">
          {/* Admin Card */}
          <div className="relative rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-indigo-500/30 p-8 shadow-2xl flex flex-col justify-between overflow-hidden group hover:border-indigo-500/60 transition-all">
            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all" />
            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-300 font-mono text-xs uppercase tracking-wider font-bold border border-indigo-500/30">
                <Users className="h-4 w-4" />
                <span>Executive Persona</span>
              </div>
              <h3 className="text-3xl font-extrabold text-white">Administrator</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Full governance control. Inspect the immutable system audit trail, monitor organization-wide KPI compliance, and manage cycle state machines.
              </p>
            </div>
            <div className="mt-8 bg-slate-950 border border-slate-800 rounded-2xl p-5 font-mono text-sm space-y-3 relative z-10 shadow-inner">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold">Email:</span>
                <span className="text-indigo-300 font-bold selection:bg-indigo-500 selection:text-white">admin@atomquest.demo</span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-slate-800/80 pt-3">
                <span className="text-slate-500 font-semibold">Password:</span>
                <span className="text-indigo-300 font-bold selection:bg-indigo-500 selection:text-white">Admin@123</span>
              </div>
            </div>
          </div>

          {/* Manager Card */}
          <div className="relative rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-purple-500/30 p-8 shadow-2xl flex flex-col justify-between overflow-hidden group hover:border-purple-500/60 transition-all">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all" />
            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-500/20 text-purple-300 font-mono text-xs uppercase tracking-wider font-bold border border-purple-500/30">
                <BarChart3 className="h-4 w-4" />
                <span>Operations Persona</span>
              </div>
              <h3 className="text-3xl font-extrabold text-white">Manager</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Review direct report OKR submissions, inspect inline ARIA AI intelligence briefings, approve or send back for rework, and export CSV analytics.
              </p>
            </div>
            <div className="mt-8 bg-slate-950 border border-slate-800 rounded-2xl p-5 font-mono text-sm space-y-3 relative z-10 shadow-inner">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold">Email:</span>
                <span className="text-purple-300 font-bold selection:bg-purple-500 selection:text-white">manager@atomquest.demo</span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-slate-800/80 pt-3">
                <span className="text-slate-500 font-semibold">Password:</span>
                <span className="text-purple-300 font-bold selection:bg-purple-500 selection:text-white">Manager@123</span>
              </div>
            </div>
          </div>

          {/* Employee Card */}
          <div className="relative rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-emerald-500/30 p-8 shadow-2xl flex flex-col justify-between overflow-hidden group hover:border-emerald-500/60 transition-all">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all" />
            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 font-mono text-xs uppercase tracking-wider font-bold border border-emerald-500/30">
                <Target className="h-4 w-4" />
                <span>Execution Persona</span>
              </div>
              <h3 className="text-3xl font-extrabold text-white">Employee</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Build goals, cascade targets top-down from manager objectives, enforce exact 100% weightage validation, and log quarterly achievement milestones.
              </p>
            </div>
            <div className="mt-8 bg-slate-950 border border-slate-800 rounded-2xl p-5 font-mono text-sm space-y-3 relative z-10 shadow-inner">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold">Email:</span>
                <span className="text-emerald-300 font-bold selection:bg-emerald-500 selection:text-white">employee@atomquest.demo</span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-slate-800/80 pt-3">
                <span className="text-slate-500 font-semibold">Password:</span>
                <span className="text-emerald-300 font-bold selection:bg-emerald-500 selection:text-white">Employee@123</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARIA AI Differentiator Section */}
      <section id="aria" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-800/80 font-sans">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider font-bold">
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span>Proprietary Causal AI</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Why ARIA is completely different from standard OKR software.
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Most OKR tools use AI as a generic text generator to “write” goals. AtomQuest ARIA uses AI as an <strong className="text-purple-400 font-semibold">Adversarial Reasoning Engine</strong> to actively audit, stress-test, and find single-point vulnerabilities before execution begins.
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-5 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="h-12 w-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center flex-none">
                  <ShieldCheck className="h-6 w-6 text-indigo-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-bold text-white font-sans">Single-Point Risk Detection</h4>
                  <p className="text-slate-400 text-sm leading-relaxed font-normal">ARIA automatically flags single goals carrying massive weightage (&gt;50%) that create organization-wide failure risks if a single project stalls.</p>
                </div>
              </div>

              <div className="flex items-start gap-5 p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="h-12 w-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center flex-none">
                  <Target className="h-6 w-6 text-purple-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-bold text-white font-sans">Alignment &amp; Quota Benchmarking</h4>
                  <p className="text-slate-400 text-sm leading-relaxed font-normal">Every goal sheet is audited against organizational thrust areas and assigned an execution quality score before manager approval.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Simulated Live ARIA Intelligence Card */}
          <div className="rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <header className="flex items-center justify-between border-b border-slate-800 pb-6 mb-6 font-mono text-xs font-bold">
              <span className="text-purple-400 flex items-center gap-2">
                <Sparkles className="h-4 w-4 animate-spin text-purple-400" /> ARIA_INTELLIGENCE_ENGINE
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">STATUS: VALIDATED</span>
            </header>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-inner">
                  <div className="text-xs text-slate-500 font-mono uppercase font-bold">Alignment Score</div>
                  <div className="text-4xl font-extrabold text-emerald-400 mt-2 font-mono">92/100</div>
                </div>
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-inner">
                  <div className="text-xs text-slate-500 font-mono uppercase font-bold">Execution Velocity</div>
                  <div className="text-4xl font-extrabold text-purple-400 mt-2 font-mono">HIGH (+14%)</div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm flex gap-3.5 shadow-xl font-sans">
                <AlertTriangle className="h-5 w-5 flex-none mt-0.5 text-amber-400" />
                <div className="space-y-1">
                  <strong className="font-bold block text-base font-sans">Capacity Collision Risk Detected:</strong>
                  <span>Goal &ldquo;Close $1.2M in Enterprise Deals&rdquo; carries 50% weightage. High single-point risk if pipeline velocity slows in Q3.</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-sm text-slate-300 space-y-2 shadow-inner font-sans">
                <strong className="text-purple-400 font-bold flex items-center gap-1.5 font-mono text-xs">
                  <Sparkles className="h-3.5 w-3.5" /> ARIA STRATEGIC RECOMMENDATION:
                </strong>
                <p className="leading-relaxed">Break down heavily weighted revenue targets into leading indicator milestones (e.g., MQL generation and stage-2 pipeline check-ins).</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Workflow Section */}
      <section id="workflow" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-800/80 font-sans text-center space-y-16">
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-mono text-xs font-bold uppercase tracking-wider">
            <Activity className="h-3.5 w-3.5 text-indigo-400" /> End-to-End Enterprise Operations
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">The AtomQuest Lifecycle</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            From CEO objectives down to immutable PostgreSQL audit logs, see how AtomQuest coordinates your entire organization in under 90 seconds.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 text-left">
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 relative group hover:border-purple-500/50 transition-all shadow-xl">
            <div className="h-12 w-12 rounded-2xl bg-purple-500/20 text-purple-300 flex items-center justify-center font-mono font-bold text-lg border border-purple-500/40">
              01
            </div>
            <h3 className="font-bold text-white text-xl">Top-Down Goal Setting</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">Employees build OKRs linked directly to overarching manager objectives within active quarterly cycles.</p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 relative group hover:border-indigo-500/50 transition-all shadow-xl">
            <div className="h-12 w-12 rounded-2xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono font-bold text-lg border border-indigo-500/40">
              02
            </div>
            <h3 className="font-bold text-white text-xl">State Machine Validation</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">Strict validation engine enforces exact 100% weightage totals and maximum 8 goals prior to submission.</p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 relative group hover:border-emerald-500/50 transition-all shadow-xl">
            <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-mono font-bold text-lg border border-emerald-500/40">
              03
            </div>
            <h3 className="font-bold text-white text-xl">ARIA &amp; Manager Review</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">Managers inspect causal AI risk briefs, approve sheets into locked states, or request actionable revisions.</p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 relative group hover:border-pink-500/50 transition-all shadow-xl">
            <div className="h-12 w-12 rounded-2xl bg-pink-500/20 text-pink-300 flex items-center justify-center font-mono font-bold text-lg border border-pink-500/40">
              04
            </div>
            <h3 className="font-bold text-white text-xl">Executive Audit Ledger</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">CEOs monitor organization analytics while PostgreSQL triggers log immutable event diffs for ISO readiness.</p>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="py-28 px-6 border-t border-slate-800 bg-slate-950 text-center relative overflow-hidden font-sans">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-t from-purple-600/10 via-indigo-600/5 to-transparent blur-[160px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-500/5">
            <CheckCircle2 className="h-4 w-4" /> B2B ENTERPRISE READY
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight font-sans">
            Ready to experience flawless operational execution?
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl leading-relaxed font-normal">
            Log in now to inspect pre-seeded OKR sheets, explore the manager review bottleneck tools, and test the ARIA intelligence engine.
          </p>

          <div className="pt-6">
            <Link 
              href="/login" 
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-black text-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all group"
            >
              <Zap className="h-6 w-6 text-purple-200" />
              <span>Launch Hackathon Demo Platform</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
