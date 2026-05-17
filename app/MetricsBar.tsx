"use client";

import { useEffect, useState, useRef } from "react";
import { Users, History, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function MetricsBar() {
  const [inView, setInView] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  const [countEmp, setCountEmp] = useState(0);
  const [countAudit, setCountAudit] = useState(0);
  const [countAlign, setCountAlign] = useState(0);
  const [countPass, setCountPass] = useState(0);

  useEffect(() => {
    const node = barRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const duration = 1500;
    const interval = 25;
    const steps = duration / interval;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      // Easing out quad
      const ease = 1 - (1 - progress) * (1 - progress);

      setCountEmp(Math.round(ease * 24));
      setCountAudit(Math.round(ease * 142));
      setCountAlign(Math.round(ease * 88));
      setCountPass(Math.round(ease * 100));

      if (step >= steps) {
        clearInterval(timer);
        setCountEmp(24);
        setCountAudit(142);
        setCountAlign(88);
        setCountPass(100);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [inView]);

  return (
    <section ref={barRef} className="border-y border-slate-800 bg-slate-900/80 backdrop-blur-xl py-12 px-6 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div className="space-y-1 p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 shadow-lg group hover:border-purple-500/40 transition-colors">
          <div className="flex items-center justify-center gap-1.5 text-purple-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="h-4 w-4" /> Tracked
          </div>
          <div className="text-4xl md:text-5xl font-black text-white tracking-tight font-mono">
            {countEmp}+
          </div>
          <div className="text-xs text-slate-400">Active Employees Tracked</div>
        </div>

        <div className="space-y-1 p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 shadow-lg group hover:border-indigo-500/40 transition-colors">
          <div className="flex items-center justify-center gap-1.5 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <History className="h-4 w-4" /> Ledger
          </div>
          <div className="text-4xl md:text-5xl font-black text-white tracking-tight font-mono">
            {countAudit}
          </div>
          <div className="text-xs text-slate-400">Immutable Audit Events</div>
        </div>

        <div className="space-y-1 p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 shadow-lg group hover:border-pink-500/40 transition-colors">
          <div className="flex items-center justify-center gap-1.5 text-pink-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="h-4 w-4" /> Intelligence
          </div>
          <div className="text-4xl md:text-5xl font-black text-white tracking-tight font-mono">
            {countAlign}%
          </div>
          <div className="text-xs text-slate-400">Average ARIA Alignment Score</div>
        </div>

        <div className="space-y-1 p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 shadow-lg group hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <CheckCircle2 className="h-4 w-4" /> Guardrails
          </div>
          <div className="text-4xl md:text-5xl font-black text-emerald-400 tracking-tight font-mono">
            {countPass}%
          </div>
          <div className="text-xs text-slate-400">Weightage Validation Pass Rate</div>
        </div>
      </div>
    </section>
  );
}
