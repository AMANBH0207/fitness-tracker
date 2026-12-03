"use client";

import { useActionState } from "react";
import type { saveTracking } from "@/actions/tracking";

export type Field = {
  name: string;
  label: string;
  value?: string | number;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
};

export function TrackingForm({ fields, action, button }: {
  fields: Field[];
  action: (previous: Parameters<typeof saveTracking>[1], form: FormData) => ReturnType<typeof saveTracking>;
  button: string;
}) {
  const [state, submit, pending] = useActionState(action, { message: "", success: false });
  const control = "w-full rounded-lg border border-border bg-background px-3 py-2";
  return (
    <form action={submit} className="space-y-4 rounded-lg border border-border bg-card p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="space-y-1 text-sm font-medium">
            <span>{field.label}</span>
            {field.options ? (
              <select className={control} name={field.name} required>
                {field.options.map((option) => <option key={option} value={option}>{option.toLowerCase()}</option>)}
              </select>
            ) : (
              <input className={control} name={field.name} required
                type={field.min === undefined ? "text" : "number"}
                min={field.min} max={field.max} step={field.step}
                maxLength={100} defaultValue={field.value} />
            )}
          </label>
        ))}
      </div>
      <button disabled={pending} className="rounded-lg bg-emerald-700 px-4 py-2 font-medium text-white disabled:opacity-60">
        {pending ? "Saving..." : button}
      </button>
      {state.message && <p role="status" className={state.success ? "text-muted-foreground" : "text-red-500"}>{state.message}</p>}
    </form>
  );
}
