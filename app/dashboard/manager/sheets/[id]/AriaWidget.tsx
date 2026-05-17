"use client";

import { useState, useEffect } from "react";
import { Sparkles, AlertTriangle, ShieldCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AriaWidget({ sheetId }: { sheetId: string }) {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await fetch("/api/v1/aria/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sheetId }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setAnalysis(data.data);
        }
      } catch (err) {
        console.error("ARIA Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [sheetId]);

  if (loading) {
    return (
      <div className="mb-6 flex items-center justify-center gap-3 rounded-lg border border-indigo-200 bg-indigo-50 p-6 text-indigo-800">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span className="font-medium text-sm">ARIA is analyzing this goal sheet...</span>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="mb-6 rounded-lg border border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-5 shadow-sm">
      <div className="flex items-center gap-2 border-b border-indigo-100 pb-3 mb-4">
        <Sparkles className="h-5 w-5 text-indigo-600" />
        <h3 className="font-bold text-indigo-900 tracking-wide">ARIA Intelligence Brief</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white rounded-md p-3 border border-indigo-100 shadow-sm">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Alignment Score</p>
          <div className="flex items-end gap-2 mt-1">
            <span className="text-2xl font-bold text-indigo-700">{analysis.score}/100</span>
            <ShieldCheck className="h-4 w-4 text-emerald-500 mb-1" />
          </div>
        </div>
        <div className="bg-white rounded-md p-3 border border-indigo-100 shadow-sm">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Difficulty Bias</p>
          <div className="flex items-end gap-2 mt-1">
            <span className="text-2xl font-bold text-indigo-700">{analysis.simulation_data?.difficultyScore}/100</span>
          </div>
        </div>
      </div>

      {analysis.flags && analysis.flags.length > 0 && (
        <div className="mb-3 space-y-2">
          {analysis.flags.map((flag: string, i: number) => (
            <div key={i} className="flex gap-2 text-sm text-amber-800 bg-amber-50 p-2 rounded border border-amber-200">
              <AlertTriangle className="h-4 w-4 flex-none mt-0.5 text-amber-600" />
              <span>{flag}</span>
            </div>
          ))}
        </div>
      )}

      <div className="text-sm text-indigo-800 bg-white p-3 rounded border border-indigo-100">
        <strong>Recommendation:</strong> {analysis.recommendation}
      </div>
    </div>
  );
}
