"use client";

import { useActionState } from "react";
import { sendMagicLink, type LoginState } from "./actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(sendMagicLink, {});

  if (state.sentTo) {
    return (
      <div role="status" className="rounded-2xl bg-brand-soft p-4 text-brand-dark">
        <p className="font-bold">Controlla la posta</p>
        <p className="mt-1 text-sm">
          Ti ho mandato un link di accesso a {state.sentTo}. Aprilo da questo dispositivo.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="nome@esempio.it"
          className="h-12 rounded-xl border border-line bg-card px-3 text-base font-normal"
        />
      </label>
      {state.error && (
        <p role="alert" className="rounded-xl bg-alert-soft px-3 py-2 text-sm text-alert">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="h-12 rounded-full bg-brand font-bold text-white disabled:opacity-60"
      >
        {pending ? "Invio…" : "Ricevi il link di accesso"}
      </button>
    </form>
  );
}
