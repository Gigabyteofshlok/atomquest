"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, Lock, Save } from "lucide-react";
import { useEffect, useMemo } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import {
  getGoalDefaultValues,
  goalSchema,
  normalizeGoalValues,
  toGoalSubmitPayload,
  type GoalFormValues,
  type GoalSubmitPayload,
} from "@/lib/schemas/goal";
import type { GoalUomType } from "@/types/api";

export interface ThrustAreaOption {
  id: string;
  name: string;
  description?: string | null;
}

export interface GoalFormProps {
  thrustAreas: ThrustAreaOption[];
  initialValues?: Partial<GoalFormValues>;
  mode?: "create" | "edit";
  currentTotalWeightage?: number;
  isSubmitting?: boolean;
  isReadOnly?: boolean;
  sharedGoalLockedFields?: boolean;
  onSubmit: (
    payload: GoalSubmitPayload,
    values: GoalFormValues,
  ) => Promise<void> | void;
  onCancel?: () => void;
  submitLabel?: string;
}

function buildDefaultValues(
  initialValues: Partial<GoalFormValues> | undefined,
): GoalFormValues {
  const base = getGoalDefaultValues();
  return {
    ...base,
    ...initialValues,
    description: initialValues?.description ?? base.description,
    targetValue: initialValues?.targetValue ?? base.targetValue,
    targetDate: initialValues?.targetDate ?? base.targetDate,
    sharedFromGoalId: initialValues?.sharedFromGoalId ?? null,
    primaryOwnerId: initialValues?.primaryOwnerId ?? null,
  };
}

export default function GoalForm({
  thrustAreas,
  initialValues,
  mode = "create",
  currentTotalWeightage = 0,
  isSubmitting = false,
  isReadOnly = false,
  sharedGoalLockedFields = false,
  onSubmit,
  onCancel,
  submitLabel,
}: GoalFormProps) {
  const defaultValues = useMemo(
    () => buildDefaultValues(initialValues),
    [initialValues],
  );

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting: isFormSubmitting },
  } = useForm<GoalFormValues>({
    resolver: zodResolver(goalSchema),
    mode: "onBlur",
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const selectedUomType = useWatch({
    control,
    name: "uomType",
  }) as GoalUomType;

  const enteredWeightage = useWatch({
    control,
    name: "weightage",
  });

  const originalWeightage = initialValues?.weightage ?? 0;
  const normalizedWeightage =
    typeof enteredWeightage === "number" && Number.isFinite(enteredWeightage)
      ? enteredWeightage
      : 0;
  const projectedTotal = currentTotalWeightage - originalWeightage + normalizedWeightage;
  const isProjectedOverLimit = projectedTotal > 100;
  const isFormDisabled = isReadOnly || isSubmitting || isFormSubmitting;
  const lockCoreFields = sharedGoalLockedFields || isReadOnly;
  const effectiveSubmitLabel =
    submitLabel ?? (mode === "edit" ? "Update Goal" : "Add Goal");

  const submit = handleSubmit(async (values) => {
    try {
      const normalized = normalizeGoalValues(values);
      const payload = toGoalSubmitPayload(normalized);
      await onSubmit(payload, normalized);
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message.trim().length > 0
          ? error.message
          : "Failed to save goal. Please try again.";
      toast.error(message);
    }
  });

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      {sharedGoalLockedFields ? (
        <div className="flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50 p-3 text-sm text-sky-800">
          <Lock className="mt-0.5 h-4 w-4 flex-none" />
          <p>
            Shared Goal: core fields are read-only. You can adjust weightage only
            within policy limits.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="thrustAreaId"
            className="text-sm font-medium text-slate-800"
            aria-label="Thrust area label"
          >
            Thrust Area
          </label>
          <select
            id="thrustAreaId"
            aria-label="Select thrust area"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:bg-slate-100"
            disabled={lockCoreFields}
            {...register("thrustAreaId")}
          >
            <option value="">Select thrust area</option>
            {thrustAreas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.name}
              </option>
            ))}
          </select>
          {errors.thrustAreaId ? (
            <p className="text-xs text-rose-600" role="alert">
              {errors.thrustAreaId.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="uomType"
            className="text-sm font-medium text-slate-800"
            aria-label="UoM type label"
          >
            UoM Type
          </label>
          <select
            id="uomType"
            aria-label="Select UoM type"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:bg-slate-100"
            disabled={lockCoreFields}
            {...register("uomType")}
          >
            <option value="min">Min (higher is better)</option>
            <option value="max">Max (lower is better)</option>
            <option value="timeline">Timeline</option>
            <option value="zero">Zero (binary)</option>
          </select>
          {errors.uomType ? (
            <p className="text-xs text-rose-600" role="alert">
              {errors.uomType.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="title"
          className="text-sm font-medium text-slate-800"
          aria-label="Goal title label"
        >
          Goal Title
        </label>
        <input
          id="title"
          type="text"
          aria-label="Goal title"
          placeholder="e.g. Increase quarterly revenue in west zone"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:bg-slate-100"
          disabled={lockCoreFields}
          {...register("title")}
        />
        {errors.title ? (
          <p className="text-xs text-rose-600" role="alert">
            {errors.title.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="description"
          className="text-sm font-medium text-slate-800"
          aria-label="Goal description label"
        >
          Description
        </label>
        <Controller
          control={control}
          name="description"
          render={({ field }) => (
            <textarea
              id="description"
              aria-label="Goal description"
              rows={4}
              placeholder="Add measurable context and assumptions for this goal."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:bg-slate-100"
              disabled={lockCoreFields}
              value={field.value ?? ""}
              onBlur={field.onBlur}
              onChange={(event) => field.onChange(event.target.value)}
              ref={field.ref}
            />
          )}
        />
        {errors.description ? (
          <p className="text-xs text-rose-600" role="alert">
            {errors.description.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {selectedUomType === "timeline" ? (
          <div className="space-y-1.5">
            <label
              htmlFor="targetDate"
              className="text-sm font-medium text-slate-800"
              aria-label="Target date label"
            >
              Target Date
            </label>
            <Controller
              control={control}
              name="targetDate"
              render={({ field }) => (
                <input
                  id="targetDate"
                  type="date"
                  aria-label="Target date"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:bg-slate-100"
                  disabled={lockCoreFields}
                  value={field.value ?? ""}
                  onBlur={field.onBlur}
                  onChange={(event) =>
                    field.onChange(
                      event.target.value.trim().length === 0
                        ? null
                        : event.target.value,
                    )
                  }
                  ref={field.ref}
                />
              )}
            />
            {errors.targetDate ? (
              <p className="text-xs text-rose-600" role="alert">
                {errors.targetDate.message}
              </p>
            ) : null}
          </div>
        ) : (
          <div className="space-y-1.5">
            <label
              htmlFor="targetValue"
              className="text-sm font-medium text-slate-800"
              aria-label="Target value label"
            >
              Target Value
            </label>
            <Controller
              control={control}
              name="targetValue"
              render={({ field }) => (
                <input
                  id="targetValue"
                  type="number"
                  step="0.01"
                  min={selectedUomType === "zero" ? 0 : undefined}
                  aria-label="Target value"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:bg-slate-100"
                  disabled={lockCoreFields || selectedUomType === "zero"}
                  value={
                    selectedUomType === "zero" ? "0" : field.value === null ? "" : field.value
                  }
                  onBlur={field.onBlur}
                  onChange={(event) => {
                    if (selectedUomType === "zero") {
                      field.onChange(0);
                      return;
                    }
                    field.onChange(
                      event.target.value.trim().length === 0
                        ? null
                        : Number(event.target.value),
                    );
                  }}
                  ref={field.ref}
                />
              )}
            />
            {errors.targetValue ? (
              <p className="text-xs text-rose-600" role="alert">
                {errors.targetValue.message}
              </p>
            ) : null}
          </div>
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="weightage"
            className="text-sm font-medium text-slate-800"
            aria-label="Weightage label"
          >
            Weightage (%)
          </label>
          <input
            id="weightage"
            type="number"
            min={10}
            max={100}
            step="0.01"
            aria-label="Goal weightage percentage"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:bg-slate-100"
            disabled={isFormDisabled}
            {...register("weightage", {
              valueAsNumber: true,
            })}
          />
          {errors.weightage ? (
            <p className="text-xs text-rose-600" role="alert">
              {errors.weightage.message}
            </p>
          ) : null}
        </div>
      </div>

      <div
        className={`rounded-lg border p-3 text-sm ${
          isProjectedOverLimit
            ? "border-rose-200 bg-rose-50 text-rose-700"
            : "border-emerald-200 bg-emerald-50 text-emerald-700"
        }`}
      >
        <div className="flex items-start gap-2">
          {isProjectedOverLimit ? (
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-none" />
          ) : (
            <Save className="mt-0.5 h-4 w-4 flex-none" />
          )}
          <div className="space-y-1">
            <p className="font-medium">
              Projected total after save: {projectedTotal.toFixed(2)}%
            </p>
            <p className="text-xs">
              Submission requires total weightage to be exactly 100.00%.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          aria-label={effectiveSubmitLabel}
          disabled={isFormDisabled || isProjectedOverLimit}
          className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting || isFormSubmitting ? "Saving..." : effectiveSubmitLabel}
        </button>

        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel goal form"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isFormDisabled}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
