"use client";

import { useState } from "react";
import { Lock, Calendar, CheckCircle2, X, Clock, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

export default function CycleDetailsModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const phases = [
    { name: "Goal Setting & Cascade", opens: "July 1, 2026", closes: "July 31, 2026", status: "Closed & Locked", type: "locked" },
    { name: "Q1 Performance Check-in", opens: "Oct 1, 2026", closes: "Oct 15, 2026", status: "Closed", type: "locked" },
    { name: "Q2 Mid-Year Review", opens: "Jan 1, 2027", closes: "Jan 15, 2027", status: "Closed", type: "locked" },
    { name: "Q3 Active Check-in", opens: "Apr 1, 2027", closes: "Apr 15, 2027", status: "ACTIVE (Due in 14d)", type: "active" },
    { name: "Q4 Fiscal Year End Review", opens: "Jul 1, 2027", closes: "Jul 15, 2027", status: "Scheduled", type: "scheduled" },
  ];

  const handleLockWindow = () => {
    setIsLocked(true);
    toast.success("FY26 Q3 Check-in window locked successfully! Re-opening requires CEO passcode.");
    setTimeout(() => setIsLocked(false), 3000);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-5 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-500/25 transition-all flex items-center gap-2 cursor-pointer font-sans"
      >
        <Lock className="h-4 w-4 flex-none" />
        <span>View Cycle Details</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans">
          <div className="w-full max-w-3xl rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <header className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4 font-sans font-bold">
              <div className="flex items-center gap-3 font-sans font-bold font-sans font-bold">
                <div className="h-10 w-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 font-sans font-bold font-sans font-bold">
                  <Calendar className="h-5 w-5 font-sans font-bold font-sans font-bold" />
                </div>
                <div className="font-sans font-bold font-sans font-bold font-sans font-bold">
                  <h3 className="text-xl font-extrabold text-white tracking-tight font-sans font-bold font-sans font-bold font-sans font-bold font-sans font-bold">Active Cycle State Machine: FY26 Q3 ACTIVE</h3>
                  <p className="text-slate-400 text-xs font-sans font-normal font-sans font-normal font-sans font-normal">Manage organization-wide OKR phases, submission deadlines, and lock windows</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-xl p-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 transition-colors cursor-pointer font-sans"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="space-y-6 font-sans font-normal">
              <div className="grid sm:grid-cols-3 gap-4 font-sans font-normal">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-sans font-normal">
                  <div className="text-xs text-slate-400 font-sans font-normal">Fiscal Year</div>
                  <div className="text-lg font-bold text-white mt-1 font-mono font-bold font-mono font-bold">FY 2026-27</div>
                </div>
                <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 font-sans font-normal">
                  <div className="text-xs text-purple-300 font-bold font-sans font-bold font-sans font-bold">Current Phase</div>
                  <div className="text-lg font-extrabold text-purple-400 mt-1 font-mono font-bold font-mono font-bold">Q3 ACTIVE</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-sans font-normal">
                  <div className="text-xs text-slate-400 font-sans font-normal">Time Remaining</div>
                  <div className="text-lg font-bold text-amber-400 mt-1 flex items-center gap-1.5 font-mono font-bold font-mono font-bold">
                    <Clock className="h-4 w-4 animate-spin font-mono font-bold font-mono font-bold" style={{ animationDuration: '10s' }} /> 14 Days
                  </div>
                </div>
              </div>

              {/* Exact Active Cycle Table */}
              <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950 font-sans font-normal">
                <table className="min-w-full divide-y divide-slate-800 text-sm font-sans font-normal">
                  <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-xs font-mono font-bold">
                    <tr>
                      <th className="px-6 py-3.5 text-left font-semibold">Cycle Phase</th>
                      <th className="px-6 py-3.5 text-left font-semibold">Opens Phase</th>
                      <th className="px-6 py-3.5 text-left font-semibold">Closes Phase</th>
                      <th className="px-6 py-3.5 text-left font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 bg-slate-950 font-sans font-normal">
                    {phases.map((p, idx) => (
                      <tr key={idx} className={`transition-colors font-sans font-normal ${p.type === 'active' ? 'bg-purple-500/10 font-bold font-sans' : 'hover:bg-slate-900/50'}`}>
                        <td className="px-6 py-4 whitespace-nowrap font-bold text-white font-sans font-bold">
                          <div className="flex items-center gap-2 font-sans font-bold font-sans font-bold">
                            {p.type === 'active' && <span className="h-2 w-2 rounded-full bg-purple-400 animate-ping flex-none font-sans font-bold font-sans font-bold" />}
                            <span>{p.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-300 font-mono text-xs font-sans font-normal">{p.opens}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-slate-300 font-mono text-xs font-sans font-normal">{p.closes}</td>
                        <td className="px-6 py-4 whitespace-nowrap font-sans font-normal">
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono border font-sans ${
                            p.type === 'active' ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 animate-pulse font-bold' :
                            p.type === 'locked' ? 'bg-slate-800 text-slate-400 border-slate-700 font-bold' :
                            'bg-slate-900 text-slate-500 border-slate-800 font-bold'
                          }`}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <footer className="mt-8 pt-4 border-t border-slate-800 flex justify-between items-center font-sans font-semibold font-sans font-bold">
                <button
                  type="button"
                  onClick={handleLockWindow}
                  disabled={isLocked}
                  className="px-5 py-2.5 rounded-xl font-bold text-sm bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 flex items-center gap-2 disabled:opacity-50 transition cursor-pointer font-sans font-bold"
                >
                  <Lock className="h-4 w-4 flex-none font-sans font-bold" />
                  <span>Lock Current Window</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm transition-all shadow-md cursor-pointer font-sans font-bold"
                >
                  Close State Machine
                </button>
              </footer>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
