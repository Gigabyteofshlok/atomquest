"use client";

import { useState } from "react";
import { Sparkles, Share2, Users, Check, X, Target, ChevronRight, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function CascadeGoalModal({ sheetId }: { sheetId: string }) {
  const [open, setOpen] = useState(false);
  const [selectedObjective, setSelectedObjective] = useState("obj-1");
  const [weightage, setWeightage] = useState(25);
  const [targetValue, setTargetValue] = useState("$1,200,000");
  const [selectedReports, setSelectedReports] = useState<string[]>(["mock-1", "mock-2"]);
  const [cascading, setCascading] = useState(false);
  const router = useRouter();

  const objectives = [
    { id: "obj-1", title: "Expand Enterprise ARR by $5M in FY26 Q3", uom: "max", defaultTarget: "$1,200,000", desc: "Top-level corporate revenue expansion priority." },
    { id: "obj-2", title: "Reduce Platform Defect Rate & Inbound TAT under 5 mins", uom: "min", defaultTarget: "5 mins", desc: "Engineering & Support operational excellence mandate." },
    { id: "obj-3", title: "Launch Global Partner Certification Academy", uom: "timeline", defaultTarget: "Sep 30, 2026", desc: "Channel enablement and ecosystem expansion." },
  ];

  const reports = [
    { id: "mock-1", name: "Marcus Johnson", role: "Senior Account Executive", currentWeight: 75 },
    { id: "mock-2", name: "Elena Rodriguez", role: "Sales Operations Lead", currentWeight: 80 },
    { id: "mock-3", name: "Rachel Zane", role: "Enterprise Sales Director", currentWeight: 100 },
  ];

  const handleToggleReport = (id: string) => {
    if (selectedReports.includes(id)) {
      setSelectedReports(selectedReports.filter(r => r !== id));
    } else {
      setSelectedReports([...selectedReports, id]);
    }
  };

  const handleCascade = () => {
    if (selectedReports.length === 0) {
      toast.error("Please select at least one direct report.");
      return;
    }

    setCascading(true);
    setTimeout(() => {
      setCascading(false);
      setOpen(false);
      toast.success("Objective successfully cascaded to selected team members!");
      router.refresh();
    }, 800);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="px-5 py-2.5 rounded-xl font-extrabold text-sm bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white shadow-xl shadow-purple-500/25 flex items-center gap-2 transform hover:scale-105 transition-all cursor-pointer font-sans"
      >
        <Share2 className="h-4 w-4" />
        <span>Cascade Goal to Team</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans">
          <div className="relative w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-pink-400">
                  <Share2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-white font-sans">Select Team Objective to Cascade</h2>
                  <p className="text-slate-400 text-xs font-sans font-normal">Push overarching manager goals into direct reports&apos; OKR sheets</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer font-sans"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 pt-6 font-sans">
              {/* Select Objective */}
              <div className="space-y-3 font-sans">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono block">
                  1. Choose Manager Objective
                </label>
                <div className="space-y-2 font-sans">
                  {objectives.map((obj) => (
                    <div
                      key={obj.id}
                      onClick={() => {
                        setSelectedObjective(obj.id);
                        setTargetValue(obj.defaultTarget);
                      }}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-4 font-sans ${
                        selectedObjective === obj.id
                          ? "bg-purple-500/10 border-purple-500 text-white shadow-lg shadow-purple-500/10 font-bold"
                          : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      <div className={`h-5 w-5 rounded-full border flex items-center justify-center mt-0.5 flex-none font-sans ${
                        selectedObjective === obj.id ? "border-purple-500 bg-purple-500 text-white" : "border-slate-700"
                      }`}>
                        {selectedObjective === obj.id && <Check className="h-3 w-3" />}
                      </div>
                      <div className="space-y-1 flex-1 font-sans">
                        <div className="font-bold text-sm text-slate-100 flex items-center justify-between font-sans">
                          <span>{obj.title}</span>
                          <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-purple-400 border border-slate-700 uppercase">
                            {obj.uom}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 font-normal">{obj.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Configure Target & Weightage */}
              <div className="grid sm:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 shadow-inner font-sans">
                <div className="space-y-2 font-sans">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono block">
                    Cascaded Target Value
                  </label>
                  <input
                    type="text"
                    value={targetValue}
                    onChange={(e) => setTargetValue(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none font-mono focus:border-purple-500 font-semibold shadow-inner"
                  />
                </div>

                <div className="space-y-2 font-sans">
                  <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono font-bold">
                    <span>Assigned Weightage</span>
                    <span className="text-purple-400 font-extrabold">{weightage}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    step="5"
                    value={weightage}
                    onChange={(e) => setWeightage(Number(e.target.value))}
                    className="w-full accent-purple-500 mt-2 bg-slate-800 h-2 rounded-lg cursor-pointer font-sans"
                  />
                </div>
              </div>

              {/* Select Reports */}
              <div className="space-y-3 font-sans">
                <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono font-bold">
                  <span>2. Select Direct Reports to Receive Objective</span>
                  <span>{selectedReports.length} Selected</span>
                </div>
                <div className="grid sm:grid-cols-3 gap-3 font-sans">
                  {reports.map((rep) => {
                    const isSel = selectedReports.includes(rep.id);
                    return (
                      <div
                        key={rep.id}
                        onClick={() => handleToggleReport(rep.id)}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 font-sans ${
                          isSel ? "bg-indigo-500/10 border-indigo-500 text-white shadow-md shadow-indigo-500/10 font-bold font-sans" : "bg-slate-950/60 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300 font-sans"
                        }`}
                      >
                        <div className={`h-4 w-4 rounded border flex items-center justify-center flex-none font-sans ${
                          isSel ? "border-indigo-500 bg-indigo-500 text-white" : "border-slate-700"
                        }`}>
                          {isSel && <Check className="h-3 w-3" />}
                        </div>
                        <div className="text-xs truncate font-sans">
                          <div className="font-bold text-slate-200 truncate font-sans">{rep.name}</div>
                          <div className="text-[11px] text-slate-500 truncate font-sans font-normal">{rep.role}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex justify-end gap-3 pt-6 border-t border-slate-800 font-sans font-bold font-semibold font-sans">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:bg-slate-800 hover:text-white transition font-sans cursor-pointer font-sans"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCascade}
                  disabled={cascading}
                  className="px-6 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-500/25 flex items-center gap-2 disabled:opacity-50 transition cursor-pointer font-sans font-bold"
                >
                  {cascading ? <Sparkles className="h-4 w-4 animate-spin flex-none" /> : <Share2 className="h-4 w-4 flex-none" />}
                  <span>Cascade Objective ({selectedReports.length} reports)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
