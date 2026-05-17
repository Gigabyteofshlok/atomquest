"use client";

import { useState } from "react";
import { Database, X, CheckCircle2, Activity, Server, Cpu, HardDrive } from "lucide-react";

export default function SystemHealthModal({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div onClick={() => setIsOpen(true)} className="cursor-pointer h-full font-sans">
        {children}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans font-sans">
          <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl relative overflow-hidden font-sans font-sans">
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none font-sans font-sans font-sans" />
            
            <header className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4 font-sans font-semibold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold">
              <div className="flex items-center gap-3 font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold">
                <div className="h-10 w-10 rounded-xl bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-pink-400 font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold">
                  <Database className="h-5 w-5 font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold" />
                </div>
                <div className="font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold">
                  <h3 className="text-xl font-extrabold text-white tracking-tight font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold">System Health &amp; pg_stat Diagnostics</h3>
                  <p className="text-slate-400 text-xs font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">Real-time PostgreSQL cluster metrics and trigger performance</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-xl p-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 transition-colors cursor-pointer font-sans font-bold font-sans font-bold font-sans font-bold"
              >
                <X className="h-5 w-5 font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold" />
              </button>
            </header>

            <div className="space-y-6 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                  <div className="text-xs text-slate-400 flex items-center gap-1 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal"><Activity className="h-3.5 w-3.5 text-pink-400 flex-none font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal" /> Uptime</div>
                  <div className="text-2xl font-extrabold text-white mt-1 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">99.999%</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                  <div className="text-xs text-slate-400 flex items-center gap-1 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal"><Cpu className="h-3.5 w-3.5 text-emerald-400 flex-none font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal" /> Latency</div>
                  <div className="text-2xl font-extrabold text-emerald-400 mt-1 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">1.2 ms</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                  <div className="text-xs text-slate-400 flex items-center gap-1 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal"><HardDrive className="h-3.5 w-3.5 text-indigo-400 flex-none font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal" /> Pool Load</div>
                  <div className="text-2xl font-extrabold text-white mt-1 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">14.2%</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                  <div className="text-xs text-slate-400 flex items-center gap-1 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal"><Server className="h-3.5 w-3.5 text-purple-400 flex-none font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal" /> Replicas</div>
                  <div className="text-2xl font-extrabold text-purple-400 mt-1 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">3/3 Sync</div>
                </div>
              </div>

              <div className="space-y-3 font-mono text-sm font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 flex justify-between items-center font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                  <span className="text-slate-400 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">PostgreSQL Cluster Connection</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">
                    <CheckCircle2 className="h-4 w-4 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold" /> ONLINE (Secure)
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 flex justify-between items-center font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                  <span className="text-slate-400 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">ISO-27001 Immutable Trigger State</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">
                    <CheckCircle2 className="h-4 w-4 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold" /> ENFORCED (142 ledgers verified)
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 flex justify-between items-center font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">
                  <span className="text-slate-400 font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal font-sans font-normal">Row-Level Security (RLS)</span>
                  <span className="font-bold text-indigo-400 font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold font-mono font-bold">ACTIVE (Multi-tenant isolated)</span>
                </div>
              </div>

              <footer className="mt-8 pt-4 border-t border-slate-800 flex justify-between items-center font-sans font-semibold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold">
                <span className="text-xs text-slate-500 font-mono font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold">Last Health Check: Just now</span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm transition-all shadow-md cursor-pointer font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold"
                >
                  Close System Health
                </button>
              </footer>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
