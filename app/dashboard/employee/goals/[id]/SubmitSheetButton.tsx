"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Send, Loader2 } from "lucide-react";

export default function SubmitSheetButton({ sheetId, totalWeightage, status }: { sheetId: string, totalWeightage: number, status: string }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isDraft = status === "draft" || status === "rework";
  const isReady = Math.abs(totalWeightage - 100) < 0.01;

  if (!isDraft) {
    return (
      <div className="inline-flex items-center px-4 py-2.5 bg-emerald-500/10 text-emerald-400 text-sm font-bold rounded-xl border border-emerald-500/30 uppercase tracking-wider font-mono">
        Status: {status.replace("_", " ")}
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!isReady) {
      toast.error("Total weightage must be exactly 100% to submit.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/v1/sheets/${sheetId}/submit`, {
        method: "PUT"
      });
      const data = await res.json();
      
      if (!res.ok || !data.success) {
        throw new Error(data?.error?.message || "Failed to submit goals");
      }

      toast.success("Goal sheet submitted successfully for manager approval!");
      router.refresh();
      router.push("/dashboard/employee");
    } catch (err: any) {
      toast.error(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <button
      onClick={handleSubmit}
      disabled={!isReady || isSubmitting}
      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 font-bold text-sm text-white shadow-lg shadow-purple-500/25 transition-all hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
      <span>Submit Goals for Approval</span>
    </button>
  );
}
