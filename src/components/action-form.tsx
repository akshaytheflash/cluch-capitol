"use client";

import { useActionState, type ReactNode } from "react";
import type { FormState } from "@/lib/ui";

type ActionFn = (prev: FormState | undefined, formData: FormData) => Promise<FormState>;

/**
 * Progressive-enhancement form wrapper for Server Actions that return
 * FormState (error/success). The action itself always re-checks auth.
 */
export default function ActionForm({
  action,
  children,
  className,
  submitLabel = "Save",
  hideSubmit = false,
}: {
  action: ActionFn;
  children?: ReactNode;
  className?: string;
  submitLabel?: string;
  hideSubmit?: boolean;
}) {
  const [state, formAction, pending] = useActionState<FormState | undefined, FormData>(action, undefined);
  return (
    <form action={formAction} className={className}>
      {state?.error && (
        <p role="alert" className="mb-3 border-2 border-alert bg-white px-3 py-2 font-bold text-alert-dark">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p role="status" className="mb-3 border-2 border-ink bg-taxi px-3 py-2 font-bold text-ink">
          {state.success}
        </p>
      )}
      {children}
      {!hideSubmit && (
        <button type="submit" disabled={pending} className={submitLabel === "Delete" || submitLabel === "Deactivate" ? "bg-alert text-white px-4 py-2 font-bold disabled:opacity-50" : "notched bg-ink text-paper font-display uppercase px-5 py-2.5 hover:bg-alert-dark disabled:opacity-50"}>
          {pending ? "Working…" : submitLabel}
        </button>
      )}
    </form>
  );
}
