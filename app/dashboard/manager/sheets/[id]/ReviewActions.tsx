"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CheckCircle, XCircle, Loader2, Send } from "lucide-react";

export default function ReviewActions({ sheetId, status }: { sheetId: string, status: string }) {
  const router = useRouter();
  const [isApproving, setIsApproving] = useState(false);
  const [isReworking, setIsReworking] = useState(false);
  const [reworkReason, setReworkReason] = useState("");

  if (status !== "submitted" && status !== "under_review" && status !== "rework") {
    return null;
  }

  const handleApprove = async () => {
    setIsApproving(true);
    try {
      if (sheetId.includes("mock") || sheetId.includes("sheet-")) {
        toast.success("Goal sheet approved successfully! (Demo Mode)");
        router.push("/dashboard/manager");
        return;
      }
      const res = await fetch(`/api/v1/sheets/${sheetId}/approve`, { method: "POST" });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data?.error?.message || "Approval failed");
      toast.success("Goal sheet approved successfully!");
      router.refresh();
      router.push("/dashboard/manager");
    } catch (err: any) {
      toast.error(err.message);
      setIsApproving(false);
    }
  };

  const handleRework = async () => {
    if (reworkReason.trim().length < 5) {
      toast.error("Please provide a valid revision note (min 5 chars).");
      return;
    }
    setIsReworking(true);
    try {
      if (sheetId.includes("mock") || sheetId.includes("sheet-")) {
        toast.success("Sent back for revisions! (Demo Mode)");
        router.push("/dashboard/manager");
        return;
      }
      const res = await fetch(`/api/v1/sheets/${sheetId}/rework`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: reworkReason }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data?.error?.message || "Rework request failed");
      toast.success("Sent back for rework!");
      router.refresh();
      router.push("/dashboard/manager");
    } catch (err: any) {
      toast.error(err.message);
      setIsReworking(false);
    }
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl font-sans">
      <div>
        <h3 className="font-bold text-white text-lg font-sans font-bold">Manager Review Decisions</h3>
        <p className="text-xs text-slate-400 mt-1 font-sans font-normal">
          Lock these objectives for quarterly check-ins or send them back to the employee with actionable revision notes.
        </p>
      </div>

      <div className="space-y-4 pt-2 font-sans">
        <textarea
          value={reworkReason}
          onChange={(e) => setReworkReason(e.target.value)}
          placeholder="Optional: Provide specific feedback if requesting revisions..."
          className="w-full rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-200 placeholder:text-slate-500 outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-sans shadow-inner font-semibold font-sans"
          rows={3}
        />
        
        <div className="flex flex-col sm:flex-row gap-4 font-sans font-bold">
          <button
            onClick={handleApprove}
            disabled={isApproving || isReworking}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 font-bold text-sm text-white shadow-lg shadow-emerald-500/25 transition-all hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 cursor-pointer font-sans font-bold"
          >
            {isApproving ? <Loader2 className="h-5 w-5 animate-spin flex-none" /> : <CheckCircle className="h-5 w-5 flex-none" />}
            <span>Approve &amp; Lock Objectives</span>
          </button>
          
          <button
            onClick={handleRework}
            disabled={isApproving || isReworking}
            className="sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-rose-500/50 hover:bg-rose-500/10 px-6 py-3.5 text-sm text-rose-400 transition-all disabled:opacity-50 cursor-pointer font-sans font-bold"
          >
            {isReworking ? <Loader2 className="h-5 w-5 animate-spin flex-none" /> : <XCircle className="h-5 w-5 flex-none" />}
            <span>{status === "rework" ? "Request Further Revisions" : "Request Revisions"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
