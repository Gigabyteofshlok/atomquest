"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import GoalForm, { type ThrustAreaOption } from "@/components/goals/GoalForm";
import WeightageBar from "@/components/goals/WeightageBar";
import type { GoalFormValues, GoalSubmitPayload } from "@/lib/schemas/goal";
import { MAX_GOALS_PER_SHEET, getGoalDefaultValues } from "@/lib/schemas/goal";

interface NewGoalClientProps {
  sheetId: string;
  thrustAreas: ThrustAreaOption[];
  initialTotal: number;
  existingGoalCount: number;
  managerGoals?: any[];
}

export default function NewGoalClient({
  sheetId,
  thrustAreas,
  initialTotal,
  existingGoalCount,
  managerGoals = [],
}: NewGoalClientProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedManagerGoalId, setSelectedManagerGoalId] = useState("");
  const [formInitialValues, setFormInitialValues] = useState<Partial<GoalFormValues>>(getGoalDefaultValues());

  const handleCancel = () => {
    router.push(`/dashboard/employee/goals/${sheetId}`);
  };

  const handleManagerGoalSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedManagerGoalId(val);

    if (!val) {
      setFormInitialValues(getGoalDefaultValues());
      return;
    }

    const mg = managerGoals.find(g => g.id === val);
    if (mg) {
      setFormInitialValues({
        thrustAreaId: mg.thrust_area_id,
        title: mg.title,
        description: mg.description,
        uomType: mg.uom_type,
        targetValue: mg.target_value,
        targetDate: mg.target_date,
        weightage: 10,
        isShared: true,
        sharedFromGoalId: mg.id,
        primaryOwnerId: mg.sheet_id, // actually needs to be employee_id of manager sheet, handled on server
      });
    }
  };

  const handleSubmit = async (
    payload: GoalSubmitPayload,
    _values: GoalFormValues,
  ) => {
    if (existingGoalCount >= MAX_GOALS_PER_SHEET) {
      toast.error(`You have reached the maximum of ${MAX_GOALS_PER_SHEET} goals per cycle.`);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/v1/sheets/${sheetId}/goals`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data?.error?.message || "Failed to create goal");
      }

      toast.success("Goal added successfully");
      router.push(`/dashboard/employee/goals/${sheetId}`);
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || "An unexpected error occurred.");
      setIsSubmitting(false);
      throw error;
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-12 items-start">
      <div className="md:col-span-8 space-y-6">
        
        {managerGoals.length > 0 && (
          <div className="rounded-xl border border-sky-200 bg-sky-50 p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-sky-800 mb-2">Align with a Manager&apos;s Goal</h3>
            <p className="text-sm text-sky-700 mb-4">You can optionally link this goal to one of your manager&apos;s goals to inherit its properties and sync your achievements upwards.</p>
            <select
              value={selectedManagerGoalId}
              onChange={handleManagerGoalSelect}
              className="w-full rounded-lg border border-sky-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-400"
            >
              <option value="">-- Create independent goal --</option>
              {managerGoals.map(g => (
                <option key={g.id} value={g.id}>{g.title}</option>
              ))}
            </select>
          </div>
        )}

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <GoalForm
            thrustAreas={thrustAreas}
            mode="create"
            currentTotalWeightage={initialTotal}
            isSubmitting={isSubmitting}
            initialValues={formInitialValues}
            sharedGoalLockedFields={!!selectedManagerGoalId}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      </div>
      
      <div className="md:col-span-4 sticky top-6">
        <WeightageBar currentTotal={initialTotal} />
      </div>
    </div>
  );
}
