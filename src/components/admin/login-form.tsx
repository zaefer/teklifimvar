"use client";

import { useActionState } from "react";
import { login, type AdminFormState } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<AdminFormState, FormData>(login, {});
  return (
    <form action={action} className="mt-6 space-y-4">
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-ink-800">
          Şifre
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          className="block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40 focus:outline-none"
        />
      </div>
      {state.error && <p className="text-sm font-medium text-rose-600">{state.error}</p>}
      <button disabled={pending} className="w-full rounded-lg bg-ink-900 px-4 py-2.5 font-semibold text-white hover:bg-ink-800 disabled:opacity-60">
        {pending ? "Kontrol ediliyor…" : "Giriş yap"}
      </button>
    </form>
  );
}
