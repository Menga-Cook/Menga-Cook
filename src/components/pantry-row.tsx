"use client";

import { removePantryItem } from "@/lib/pantry-store";
import { CATEGORY_LABELS, expiryLabel, urgencyOf, type PantryItem } from "@/lib/pantry";
import { CheckIcon } from "./icons";

const BADGE: Record<ReturnType<typeof urgencyOf>, string> = {
  scaduto: "bg-ink text-white",
  subito: "bg-alert text-white",
  settimana: "bg-warn-soft text-warn",
  ok: "bg-brand-soft text-brand-dark",
};

export function PantryRow({ item, today }: { item: PantryItem; today: string }) {
  const urgency = urgencyOf(item.expires_on, today);
  const details = [item.quantity, CATEGORY_LABELS[item.category]].filter(Boolean).join(" · ");
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="truncate font-bold">{item.name}</p>
        <p className="truncate text-xs text-muted">{details}</p>
      </div>
      <span
        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${BADGE[urgency]}`}
        title={item.expiry_estimated ? "Scadenza stimata" : "Scadenza dall'etichetta"}
      >
        {item.expiry_estimated ? "~" : ""}
        {expiryLabel(item.expires_on, today)}
      </span>
      <button
        type="button"
        onClick={() => removePantryItem(item.id)}
        aria-label={`Segna ${item.name} come usato`}
        className="flex size-11 items-center justify-center rounded-full text-muted hover:bg-brand-soft hover:text-brand"
      >
        <CheckIcon size={20} />
      </button>
    </li>
  );
}
