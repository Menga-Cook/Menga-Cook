"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { addPantryItem } from "@/lib/pantry-store";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  isCategory,
  isLocation,
  LOCATION_LABELS,
  LOCATIONS,
  type Category,
} from "@/lib/pantry";

export interface AddItemDefaults {
  name?: string;
  category?: Category;
  quantity?: string | null;
}

const field = "h-12 w-full rounded-xl border border-line bg-card px-3 text-base font-normal";
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function AddItemForm({ defaults = {} }: { defaults?: AddItemDefaults }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const category = form.get("category");
    const location = form.get("location");
    const quantity = String(form.get("quantity") ?? "").trim() || null;
    const expires = String(form.get("expires_on") ?? "").trim();

    if (!name) return setError("Scrivi il nome del prodotto.");
    if (!isCategory(category) || !isLocation(location)) return setError("Categoria o posizione non valida.");
    if (expires && !ISO_DATE.test(expires)) return setError("Data di scadenza non valida.");

    try {
      addPantryItem({ name, category, location, quantity, expires_on: expires || null });
    } catch (e) {
      return setError(e instanceof Error ? e.message : "Salvataggio non riuscito.");
    }
    router.push("/frigo");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Prodotto
        <input name="name" required maxLength={80} placeholder="Es. mozzarella" defaultValue={defaults.name} className={field} />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1.5 text-sm font-bold">
          Categoria
          <select name="category" defaultValue={defaults.category ?? "altro"} className={field}>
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
        <input name="quantity" maxLength={40} placeholder="Es. 2 pezzi, 500 g" defaultValue={defaults.quantity ?? undefined} className={field} />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Scadenza
        <input name="expires_on" type="date" className={field} />
        <span className="text-xs font-normal text-muted">
          Se la lasci vuota la stimo in base a categoria e posizione.
        </span>
      </label>

      {error && (
        <p role="alert" className="rounded-xl bg-alert-soft px-3 py-2 text-sm text-alert">
          {error}
        </p>
      )}

      <button type="submit" className="h-12 rounded-full bg-brand font-extrabold text-white shadow-[0_3px_0_var(--color-brand-dark)]">
        Salva prodotto
      </button>
    </form>
  );
}
