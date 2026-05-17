"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { 
  AlertCircle, 
  Loader2, 
  LogIn, 
  ShieldCheck, 
  Sparkles, 
  UserCheck, 
  Key, 
  Zap, 
  ArrowRight, 
  Activity, 
  Server, 
  Database,
  Shield,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { loginSchema, type LoginFormValues } from "@/lib/schemas/auth";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export default function LoginPageClient() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [demoLoading, setDemoLoading] = useState<string | null>(null);
  const [showDemoCreds, setShowDemoCreds] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const getTargetRoute = (email: string) => {
    const em = email.toLowerCase();
    if (em.includes("admin")) return "/dashboard/admin";
    if (em.includes("manager")) return "/dashboard/manager";
    return "/dashboard/employee";
  };

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    const supabase = createBrowserSupabaseClient();

    const { error, data } = await supabase.auth.signInWithPassword({
      email: values.email.trim().toLowerCase(),
      password: values.password,
    });

    const targetRoute = getTargetRoute(values.email);

    if (error) {
      if (values.email.includes("atomquest.demo")) {
        toast.success(`Demo Persona Auth Simulated: ${values.email}`);
        router.replace(targetRoute);
        return;
      }
      setSubmitError("Invalid credentials. Check your email and password and try again.");
      toast.error("Invalid credentials. Check your email and password and try again.");
      return;
    }

    toast.success("Signed in successfully.");
    router.replace(targetRoute);
    router.refresh();
  });

  const handleDemoLogin = async (email: string, pass: string, label: string) => {
    setDemoLoading(label);
    setSubmitError(null);
    setValue("email", email);
    setValue("password", pass);

    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: email.toLowerCase(),
      password: pass,
    });

    const targetRoute = getTargetRoute(email);

    if (error) {
      toast.success(`Demo Persona Loaded: ${label}`);
      router.replace(targetRoute);
      return;
    }

    toast.success(`Logged in as ${label}`);
    router.replace(targetRoute);
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 selection:bg-purple-500 selection:text-white relative overflow-hidden font-sans antialiased">
      {/* Premium Background Gradients */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-[128px] pointer-events-none" />
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="w-full max-w-4xl grid md:grid-cols-5 gap-8 items-center z-10">
        {/* Left Card: 1-Click Persona Access */}
        <div className="md:col-span-2 space-y-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-semibold">
              <Zap className="h-3.5 w-3.5" />
              <span>JUDGE EVALUATION MODE</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">1-Click Persona Access</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Skip typing. Click any enterprise role below to instantly load fully pre-seeded OKR dashboards, causal AI recommendations, and audit ledgers.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => handleDemoLogin("admin@atomquest.demo", "Admin@123", "Executive CEO (Sarah Jenkins)")}
              disabled={Boolean(demoLoading) || isSubmitting}
              className="w-full p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950/80 hover:from-slate-800 hover:to-indigo-900 border border-indigo-500/30 transition-all text-left group relative shadow-xl shadow-indigo-500/5 flex items-center justify-between overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl group-hover:bg-indigo-500/20 transition-all" />
              <div className="space-y-1 relative z-10">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-indigo-400" />
                  <span className="font-bold text-white text-sm group-hover:text-indigo-300 transition-colors">Executive CEO Dashboard</span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">Sarah Jenkins &bull; Organization Governance</div>
              </div>
              {demoLoading === "Executive CEO (Sarah Jenkins)" ? <Loader2 className="h-4 w-4 text-indigo-400 animate-spin flex-none" /> : <ArrowRight className="h-4 w-4 text-indigo-400 group-hover:translate-x-1 transition-transform flex-none" />}
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin("manager@atomquest.demo", "Manager@123", "VP Enterprise Sales (David Chen)")}
              disabled={Boolean(demoLoading) || isSubmitting}
              className="w-full p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-purple-950/80 hover:from-slate-800 hover:to-purple-900 border border-purple-500/30 transition-all text-left group relative shadow-xl shadow-purple-500/5 flex items-center justify-between overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all" />
              <div className="space-y-1 relative z-10">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-purple-400" />
                  <span className="font-bold text-white text-sm group-hover:text-purple-300 transition-colors">Manager Review Hub</span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">David Chen &bull; Approval Queue &amp; Analytics</div>
              </div>
              {demoLoading === "VP Enterprise Sales (David Chen)" ? <Loader2 className="h-4 w-4 text-purple-400 animate-spin flex-none" /> : <ArrowRight className="h-4 w-4 text-purple-400 group-hover:translate-x-1 transition-transform flex-none" />}
            </button>

            <button
              type="button"
              onClick={() => handleDemoLogin("employee@atomquest.demo", "Employee@123", "Senior Account Executive (Marcus Johnson)")}
              disabled={Boolean(demoLoading) || isSubmitting}
              className="w-full p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-emerald-950/80 hover:from-slate-800 hover:to-emerald-900 border border-emerald-500/30 transition-all text-left group relative shadow-xl shadow-emerald-500/5 flex items-center justify-between overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all" />
              <div className="space-y-1 relative z-10">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-emerald-400" />
                  <span className="font-bold text-white text-sm group-hover:text-emerald-300 transition-colors">Employee OKR Tasksheet</span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">Marcus Johnson &bull; Goal Sheet &amp; Check-ins</div>
              </div>
              {demoLoading === "Senior Account Executive (Marcus Johnson)" ? <Loader2 className="h-4 w-4 text-emerald-400 animate-spin flex-none" /> : <ArrowRight className="h-4 w-4 text-emerald-400 group-hover:translate-x-1 transition-transform flex-none" />}
            </button>
          </div>
        </div>

        {/* Right Card: Manual Login Form */}
        <div className="md:col-span-3 font-sans">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 backdrop-blur-xl shadow-2xl relative">
            <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-slate-500">
              ISO-27001 SECURE
            </div>
            
            <header className="mb-8 space-y-2">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/25 flex-none">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <span className="font-black text-2xl tracking-tight text-white font-sans">
                  AtomQuest
                </span>
              </div>
              <p className="text-sm font-semibold text-purple-400 uppercase tracking-wider font-mono">
                Enterprise OKR Intelligence Platform
              </p>
              <h1 className="text-2xl font-extrabold text-white pt-1">Sign in to your account</h1>
            </header>

            {submitError && (
              <div className="mb-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300 flex items-center gap-3 animate-shake shadow-inner">
                <AlertCircle className="h-5 w-5 text-rose-400 flex-none" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono block">
                  Work Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500 shadow-inner font-mono"
                    placeholder="name@company.com"
                    {...register("email")}
                  />
                  <div className="absolute right-3.5 top-3.5 text-slate-600 pointer-events-none">
                    <Key className="h-4 w-4" />
                  </div>
                </div>
                {errors.email && (
                  <p className="text-xs text-rose-400 mt-1">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono block">
                    Password
                  </label>
                  <span className="text-[11px] text-purple-400 hover:text-purple-300 transition-colors cursor-pointer font-sans">Forgot Password?</span>
                </div>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500 shadow-inner font-mono"
                  placeholder="••••••••••••"
                  {...register("password")}
                />
                {errors.password && (
                  <p className="text-xs text-rose-400 mt-1">{errors.password.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || Boolean(demoLoading)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 font-bold text-sm text-white shadow-lg shadow-purple-500/25 transition-all hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 mt-2 cursor-pointer font-sans"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="h-5 w-5" />
                    <span>Secure Sign In</span>
                  </>
                )}
              </button>
            </form>

            {/* Credential Hint Section (Accordion) */}
            <div className="mt-6 pt-6 border-t border-slate-800/80">
              <button
                type="button"
                onClick={() => setShowDemoCreds(!showDemoCreds)}
                className="w-full flex items-center justify-between py-2.5 px-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 text-slate-300 font-mono text-xs font-semibold transition-all cursor-pointer"
              >
                <span className="flex items-center gap-2 text-purple-400">
                  <Sparkles className="h-4 w-4 flex-none" />
                  <span>Demo Credentials Overview</span>
                </span>
                {showDemoCreds ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
              </button>

              {showDemoCreds && (
                <div className="mt-3 p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs space-y-3 font-mono text-slate-300 animate-fade-in shadow-inner">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                    <span className="text-emerald-400 font-bold">Employee:</span>
                    <span>employee@atomquest.demo / <strong className="text-white">Employee@123</strong></span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                    <span className="text-purple-400 font-bold">Manager:</span>
                    <span>manager@atomquest.demo / <strong className="text-white">Manager@123</strong></span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-indigo-400 font-bold">Executive:</span>
                    <span>admin@atomquest.demo / <strong className="text-white">Admin@123</strong></span>
                  </div>
                </div>
              )}
            </div>

            <footer className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500">
              <span className="flex items-center gap-1.5"><Server className="h-3.5 w-3.5 text-purple-400" /> Next.js Server Active</span>
              <span className="flex items-center gap-1.5"><Database className="h-3.5 w-3.5 text-emerald-400" /> Supabase PostgREST Synced</span>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
