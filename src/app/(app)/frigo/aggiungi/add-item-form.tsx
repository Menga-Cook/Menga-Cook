"use client";

import { useActionState } from "react";
import { addItem, type AddItemState } from "../actions";
import { CATEGORIES, CATEGORY_LABELS, LOCATION_LABELS, LOCATIONS } from "@/lib/pantry";

const field = "h-12 w-full rounded-xl border border-line bg-card px-3 text-base font-normal";

export function AddItemForm() {
  const [state, action, pending] = useActionState<AddItemState, FormData>(addItem, {});

  return (
    <form action={action} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Prodotto
        <input name="name" required maxLength={80} placeholder="Es. mozzarella" className={field} />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1.5 text-sm font-bold">
          Categoria
          <select name="category" defaultValue="altro" className={field}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-bold">
          Dove
          <select name="location" defaultValue="frigo" className={field}>
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>{LOCATION_LABELS[l]}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-bold">
        <span>
          Quantità <span className="font-normal text-muted">(facoltativa)</span>
        </span>
        <input name="quantity" maxLength={40} placeholder="Es. 2 pezzi, 500 g" className={field} />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Scadenza
        <input name="expires_on" type="date" className={field} />
        <span className="text-xs font-normal text-muted">
          Se la lasci vuota la stimo in base a categoria e posizione.
        </span>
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
        {pending ? "Salvo…" : "Salva prodotto"}
      </button>
    </form>
  );
}
