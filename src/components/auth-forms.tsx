"use client";

import { useActionState } from "react";
import { login, signup } from "@/app/actions/auth";
import { inputCls, labelCls, firstError, type FormState } from "@/lib/ui";

function ErrorText({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p role="alert" className="mt-1 text-sm font-bold text-alert-dark">
      {msg}
    </p>
  );
}

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState | undefined, FormData>(login, undefined);
  return (
    <form action={action} className="space-y-4">
      {state?.error && (
        <p role="alert" className="border-2 border-alert bg-white px-3 py-2 font-bold text-alert-dark">
          {state.error}
        </p>
      )}
      <div>
        <label htmlFor="email" className={labelCls}>Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required className={inputCls} />
        <ErrorText msg={firstError(state, "email")} />
      </div>
      <div>
        <label htmlFor="password" className={labelCls}>Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={inputCls} />
        <ErrorText msg={firstError(state, "password")} />
      </div>
      <button type="submit" disabled={pending} className="notched w-full bg-ink px-6 py-3 font-display text-xl uppercase text-paper hover:bg-alert-dark disabled:opacity-50">
        {pending ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}

export function SignupForm({ initialRole }: { initialRole: "CUSTOMER" | "MECHANIC" }) {
  const [state, action, pending] = useActionState<FormState | undefined, FormData>(signup, undefined);
  return (
    <form action={action} className="space-y-4">
      {state?.error && (
        <p role="alert" className="border-2 border-alert bg-white px-3 py-2 font-bold text-alert-dark">
          {state.error}
        </p>
      )}
      <fieldset>
        <legend className={labelCls}>I am joining as</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <label className="flex cursor-pointer items-center gap-2 border-2 border-ink bg-white px-3 py-3 font-bold has-checked:bg-taxi">
            <input type="radio" name="role" value="CUSTOMER" defaultChecked={initialRole === "CUSTOMER"} className="h-5 w-5 accent-[#b91e06]" />
            Customer
          </label>
          <label className="flex cursor-pointer items-center gap-2 border-2 border-ink bg-white px-3 py-3 font-bold has-checked:bg-taxi">
            <input type="radio" name="role" value="MECHANIC" defaultChecked={initialRole === "MECHANIC"} className="h-5 w-5 accent-[#b91e06]" />
            Mechanic
          </label>
        </div>
        <ErrorText msg={firstError(state, "role")} />
      </fieldset>
      <div>
        <label htmlFor="name" className={labelCls}>Full name</label>
        <input id="name" name="name" autoComplete="name" required className={inputCls} />
        <ErrorText msg={firstError(state, "name")} />
      </div>
      <div>
        <label htmlFor="email" className={labelCls}>Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required className={inputCls} />
        <ErrorText msg={firstError(state, "email")} />
      </div>
      <div>
        <label htmlFor="password" className={labelCls}>Password</label>
        <input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} className={inputCls} />
        <p className="mt-1 text-sm text-ink/70">At least 8 characters, with a letter and a number.</p>
        <ErrorText msg={firstError(state, "password")} />
      </div>
      <button type="submit" disabled={pending} className="notched w-full bg-ink px-6 py-3 font-display text-xl uppercase text-paper hover:bg-alert-dark disabled:opacity-50">
        {pending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
