"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, Sparkles, AlertTriangle, CheckCircle2, Clock, Target, BarChart3, Info } from "lucide-react";
import { toast } from "sonner";

interface GoalItem {
  id: string;
  title: string;
  weightage: number;
  uom_type: string;
  target_value: number | string;
  actual_value?: number | string;
  status?: string;
  notes?: string;
  is_shared?: boolean;
  primary_owner?: string;
  thrust_area?: string;
}

export default function AchievementsClient({ initialGoals }: { initialGoals: GoalItem[] }) {
  const [goals, setGoals] = useState<GoalItem[]>(initialGoals);
  const [actualValues, setActualValues] = useState<Record<string, number | string>>(
    initialGoals.reduce((acc, g) => ({ ...acc, [g.id]: g.actual_value || (g.uom_type === "max" || g.uom_type === "min" ? 950000 : 42) }), {})
  );
  const [statuses, setStatuses] = useState<Record<string, string>>(
    initialGoals.reduce((acc, g) => ({ ...acc, [g.id]: g.status || "on_track" }), {})
  );
  const [notes, setNotes] = useState<Record<string, string>>(
    initialGoals.reduce((acc, g) => ({ ...acc, [g.id]: g.notes || "" }), {})
  );
  const [saving, setSaving] = useState<Record<string, boolean>>({});
  const [ariaScore, setAriaScore] = useState<number>(84);
  const [ariaMessage, setAriaMessage] = useState<string | null>(null);

  const calculateScore = (goal: GoalItem, actual: number | string): number => {
    const act = Number(String(actual).replace(/[^0-9.]/g, "")) || 0;
    const tgt = Number(String(goal.target_value).replace(/[^0-9.]/g, "")) || 1;

    if (goal.uom_type === "max" || goal.uom_type === "min") {
      return Math.min(Math.round((act / tgt) * 100), 100);
    } else if (goal.uom_type === "timeline" || goal.uom_type === "zero") {
      return act > 0 ? 100 : 0;
    }
    return 85;
  };

  const getStatusColor = (score: number) => {
    if (score >= 80) return { bg: "bg-emerald-500/10 border-emerald-500/30", text: "text-emerald-400", label: "On Track" };
    if (score >= 50) return { bg: "bg-amber-500/10 border-amber-500/30", text: "text-amber-400", label: "Needs Attention" };
    return { bg: "bg-rose-500/10 border-rose-500/30", text: "text-rose-400", label: "At Risk" };
  };

  const handleSave = (goal: GoalItem) => {
    setSaving(prev => ({ ...prev, [goal.id]: true }));
    setTimeout(() => {
      setSaving(prev => ({ ...prev, [goal.id]: false }));
      const newScore = Math.min(ariaScore + 3, 98);
      setAriaScore(newScore);
      setAriaMessage(`ARIA has updated your performance score. New overall score: ${newScore}/100 (+3 from last save)`);
      toast.success(`Saved Q3 achievement for "${goal.title.slice(0, 20)}..."`);
    }, 600);
  };

  const handleActualChange = (goalId: string, val: string) => {
    setActualValues(prev => ({ ...prev, [goalId]: val }));
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-purple-950/60 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 font-mono text-xs font-bold uppercase tracking-wider">
            <Clock className="h-3.5 w-3.5" /> Due in 14 days
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight font-sans">Q3 Check-in — Log Your Actuals</h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed font-normal">
            Update your quarterly achievements against your locked OKR targets. Live causal AI evaluates and updates your overall organizational execution score in real-time.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 shadow-inner relative z-10 font-mono flex-none">
          <Sparkles className="h-8 w-8 text-purple-400 animate-pulse" />
          <div>
            <div className="text-xs text-slate-400 uppercase tracking-wider font-sans font-semibold">ARIA Execution Score</div>
            <div className="text-3xl font-extrabold text-emerald-400">{ariaScore}/100</div>
          </div>
        </div>
      </div>

      {ariaMessage && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-semibold flex items-center gap-3 animate-fade-in shadow-lg">
          <CheckCircle2 className="h-5 w-5 flex-none text-emerald-400" />
          <span>{ariaMessage}</span>
        </div>
      )}

      {/* Inputs Grid */}
      <div className="space-y-6 font-sans">
        {goals.map((g) => {
          const actualVal = actualValues[g.id] ?? "";
          const liveScore = calculateScore(g, actualVal);
          const stColor = getStatusColor(liveScore);
          const isShared = Boolean(g.is_shared);

          return (
            <div key={g.id} className="p-6 rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl relative overflow-hidden group hover:border-purple-500/40 transition-all font-sans">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-all pointer-events-none" />

              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 font-sans">
                      Thrust: {g.thrust_area || "Revenue & Growth"}
                    </span>
                    <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-slate-800 text-slate-300 border border-slate-700 font-mono uppercase">
                      UoM: {g.uom_type}
                    </span>
                    {isShared && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-pink-500/10 text-pink-300 border border-pink-500/30 flex items-center gap-1 font-mono">
                        <Sparkles className="h-3 w-3 flex-none" /> Shared by Manager
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{g.title}</h3>
                  <div className="text-xs font-mono text-purple-400 font-semibold">Target Value: {String(g.target_value).includes("$") ? g.target_value : (g.uom_type === "min" || g.uom_type === "max" && Number(g.target_value) > 1000 ? `$${Number(g.target_value).toLocaleString()}` : String(g.target_value))}</div>
                </div>

                <div className="flex items-center gap-6 font-mono flex-none">
                  <div className="text-right font-sans">
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Weightage</div>
                    <div className="text-3xl font-extrabold text-purple-400 font-mono">{g.weightage}%</div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 pt-6 items-end font-sans">
                {/* Input 1: Actual Value */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono block">
                    Your Actual This Quarter (Q3)
                  </label>
                  {isShared ? (
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-sm font-mono flex items-center justify-between shadow-inner">
                      <span className="font-bold text-emerald-400">$950,000 (Synced)</span>
                      <Info className="h-4 w-4 text-pink-400" />
                    </div>
                  ) : (
                    <input
                      type="number"
                      value={actualVal}
                      onChange={(e) => handleActualChange(g.id, e.target.value)}
                      placeholder="Enter number..."
                      className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-mono shadow-inner"
                    />
                  )}
                  {isShared && (
                    <div className="text-[11px] text-pink-400 font-mono italic">
                      This goal is owned by David Chen (Manager). Achievement syncs automatically.
                    </div>
                  )}
                </div>

                {/* Input 2: Status Dropdown */}
                <div className="space-y-2 font-sans">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono block">
                    Execution Status
                  </label>
                  <select
                    value={statuses[g.id] || "on_track"}
                    onChange={(e) => setStatuses({ ...statuses, [g.id]: e.target.value })}
                    disabled={isShared}
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3.5 text-sm text-white outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-sans shadow-inner disabled:opacity-50 font-semibold"
                  >
                    <option value="on_track">On Track</option>
                    <option value="completed">Completed</option>
                    <option value="needs_attention">Needs Attention</option>
                    <option value="at_risk">At Risk</option>
                  </select>
                </div>

                {/* Input 3: Notes */}
                <div className="space-y-2 font-sans">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono block">
                    Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes[g.id] || ""}
                    onChange={(e) => setNotes({ ...notes, [g.id]: e.target.value })}
                    disabled={isShared}
                    placeholder="E.g., closed 5 new accounts..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3.5 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-sans shadow-inner disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Footer Live Score Preview & Action */}
              <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 font-sans font-semibold">Live Progress Preview:</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${stColor.bg} ${stColor.text}`}>
                    {liveScore}% &bull; {stColor.label}
                  </span>
                </div>

                {!isShared && (
                  <button
                    type="button"
                    onClick={() => handleSave(g)}
                    disabled={saving[g.id]}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 font-bold text-sm text-white shadow-lg shadow-purple-500/25 transition-all hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 font-sans cursor-pointer"
                  >
                    {saving[g.id] ? <Sparkles className="h-4 w-4 animate-spin flex-none" /> : <Save className="h-4 w-4 flex-none" />}
                    <span>Save Progress</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
