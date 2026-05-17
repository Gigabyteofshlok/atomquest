import React from "react";

export interface WeightageBarProps {
  currentTotal: number;
}

export default function WeightageBar({ currentTotal }: WeightageBarProps) {
  const isOver = currentTotal > 100;
  const isExact = currentTotal === 100;
  const percentage = Math.min(Math.max(currentTotal, 0), 100);

  let barColor = "bg-sky-500";
  let textColor = "text-sky-700";

  if (isExact) {
    barColor = "bg-emerald-500";
    textColor = "text-emerald-700";
  } else if (isOver) {
    barColor = "bg-rose-500";
    textColor = "text-rose-700";
  }

  return (
    <div className="w-full space-y-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-800">Total Goal Weightage</h3>
        <span className={`text-sm font-bold ${textColor}`}>
          {currentTotal.toFixed(2)}% / 100%
        </span>
      </div>
      
      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full transition-all duration-500 ease-out ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="text-xs text-slate-500">
        {isExact
          ? "Weightage is exactly 100%. Ready for submission."
          : isOver
            ? "Weightage exceeds 100%. Please adjust your goals."
            : "Total weightage across all goals must equal exactly 100% to submit."}
      </p>
    </div>
  );
}
