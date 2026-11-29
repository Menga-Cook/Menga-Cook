"use client";

import { movePantryItem, removePantryItem } from "@/lib/pantry-store";
import {
  expiryLabel,
  isLocation,
  LOCATION_LABELS,
  LOCATIONS,
  urgencyOf,
  type Category,
  type PantryItem,
} from "@/lib/pantry";
import { CheckIcon } from "./icons";

const BADGE: Record<ReturnType<typeof urgencyOf>, string> = {
  scaduto: "bg-ink text-white",
  subito: "bg-brand text-white",
  settimana: "bg-warn text-white",
  ok: "bg-basil-soft text-basil-dark",
};

/** Soft tint per category, like the colour of what's inside the jar. */
const TINT: Record<Category, string> = {
  latticini: "#f2ebdd",
  carne: "#f1d4c4",
  pesce: "#d6e3ea",
  verdura: "#c9d8b4",
  frutta: "#f5d9a8",
  uova: "#f3e3c3",
  pane: "#e8cfa5",
  salse: "#e9c2b4",
  altro: "#e6dccd",
};

export function PantryTile({ item, today }: { item: PantryItem; today: string }) {
  const urgency = urgencyOf(item.expires_on, today);
  return (
    <li className="flex flex-col items-center gap-1.5 rounded-t-xl rounded-b-md border border-line bg-card px-2 pt-3 pb-2 text-center">
      <span
        aria-hidden="true"
        className="flex size-11 items-center justify-center rounded-full font-display text-lg font-bold text-ink/70"
        style={{ background: TINT[item.category] }}
      >
        {item.name.charAt(0).toUpperCase()}
      </span>
      <span className="line-clamp-2 text-sm leading-tight font-extrabold">{item.name}</span>
      {item.quantity && <span className="text-xs text-muted">{item.quantity}</span>}
      <span
        className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${BADGE[urgency]}`}
        title={item.expiry_estimated ? "Scadenza stimata" : "Scadenza dall'etichetta"}
      >
        {item.expiry_estimated ? "~" : ""}
        {expiryLabel(item.expires_on, today)}
      </span>
      <label className="relative mt-0.5 w-full">
        <span className="sr-only">Sposta {item.name} in</span>
        <select
          value={item.location}
          onChange={(e) => {
            if (isLocation(e.target.value)) movePantryItem(item.id, e.target.value);
          }}
          className="h-9 w-full appearance-none rounded-lg border border-line bg-ground pr-6 pl-2 text-center text-xs font-bold text-ink"
        >
          {LOCATIONS.map((l) => (
            <option key={l} value={l}>
              {LOCATION_LABELS[l]}
            </option>
          ))}
        </select>
        <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-[10px] text-muted">
          ▾
        </span>
      </label>
      <button
        type="button"
        onClick={() => removePantryItem(item.id)}
        aria-label={`Segna ${item.name} come usato`}
        className="flex h-11 w-full items-center justify-center gap-1 rounded-lg text-xs font-bold text-muted hover:bg-basil-soft hover:text-basil-dark"
      >
        <CheckIcon size={16} /> Usato
      </button>
    </li>
  );
}
