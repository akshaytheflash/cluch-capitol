// Shared form/table classes matching the existing poster theme (taxi/ink/paper/alert).

export const inputCls =
  "w-full border-2 border-ink bg-white px-3 py-2 text-base text-ink placeholder:text-ink/40 focus-visible:outline-alert";
export const labelCls = "block text-sm font-bold uppercase tracking-wide text-ink";
export const btnPrimary =
  "notched inline-flex items-center gap-2 bg-ink px-5 py-2.5 font-display uppercase text-lg text-paper hover:bg-alert-dark disabled:opacity-50";
export const btnAlert =
  "notched inline-flex items-center gap-2 bg-alert px-5 py-2.5 font-display uppercase text-lg text-white hover:bg-alert-dark disabled:opacity-50";
export const btnGhost =
  "inline-flex items-center gap-2 border-2 border-ink bg-paper px-4 py-2 font-bold text-ink hover:bg-taxi disabled:opacity-50";
export const cardCls = "border-[3px] border-ink bg-paper p-5 sm:p-6";
export const thCls = "px-3 py-2 text-left font-display uppercase text-sm tracking-wide";
export const tdCls = "px-3 py-2 align-top text-base";

export interface FormState {
  error?: string;
  success?: string;
  errors?: Record<string, string[]>;
}

export function firstError(state: FormState | undefined, field: string): string | undefined {
  return state?.errors?.[field]?.[0];
}
