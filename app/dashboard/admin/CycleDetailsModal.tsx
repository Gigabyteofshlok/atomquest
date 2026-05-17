"use client";

import { useState } from "react";
import { Lock, Calendar, CheckCircle2, X } from "lucide-react";

export default function CycleDetailsModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-500/25 transition-all flex items-center gap-2 cursor-pointer"
      >
        <Lock className="h-4 w-4" />
        <span>View Cycle Details</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in font-sans">
          <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <header className="flex justify-between items-center mb-6 border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-6 w-6 text-purple-400" />
                <h3 className="text-xl font-extrabold text-white tracking-tight">Cycle State Machine: FY26 Q3</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-xl p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="space-y-4 font-mono text-sm">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex justify-between items-center">
                <span className="text-slate-400">Fiscal Year</span>
                <span className="font-bold text-white">FY 2026-27</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex justify-between items-center">
                <span className="text-slate-400">Goal Setting Window</span>
                <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Locked (Closed)
                </span>
              </div>
              <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 flex justify-between items-center">
                <span className="text-purple-300 font-bold">Q3 Check-in Window</span>
                <span className="font-bold text-purple-400 animate-pulse font-mono">ACTIVE (Due in 14d)</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex justify-between items-center">
                <span className="text-slate-400">Q4 Window Opens</span>
                <span className="font-bold text-slate-500">March 1, 2027</span>
              </div>
            </div>

            <footer className="mt-8 pt-4 border-t border-slate-800 text-right font-sans">
              <button
                onClick={() => setIsOpen(false)}
                className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm transition-all shadow-md"
              >
                Close Details
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
