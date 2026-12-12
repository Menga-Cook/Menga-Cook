"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon } from "@/components/icons";
import { computeTargets, foodFilter, formatShoppingQty, shoppingList, type ShoppingItem } from "@/lib/diet";
import { clearChecked, toggleChecked, useDiet } from "@/lib/diet-store";
import { usePantry } from "@/lib/pantry-store";

export function ShoppingList() {
  const diet = useDiet();
  const pantry = usePantry();
  const [copied, setCopied] = useState(false);

  if (diet === undefined) return <div className="h-64 animate-pulse rounded-md bg-line-soft" aria-hidden="true" />;
  if (diet === null) {
    return (
      <div className="flex flex-col gap-3 rounded-md border border-line bg-card p-5 text-center">
        <p className="text-[15px]">Non hai ancora una dieta salvata.</p>
        <Link href="/dieta" className="flex h-12 items-center justify-center rounded-full bg-brand font-extrabold text-white">
          Crea la tua dieta
        </Link>
      </div>
    );
  }

  const { dailyKcal } = computeTargets(diet.profile);
  const items = shoppingList(diet.plan, dailyKcal, (pantry ?? []).map((p) => p.name), foodFilter(diet.profile));
  const toBuy = items.filter((i) => !i.inPantry && i.qty !== undefined);
  const atHome = items.filter((i) => i.inPantry && i.qty !== undefined);
  const pantryStaples = items.filter((i) => i.qty === undefined);
  const left = items.filter((i) => !diet.checked.includes(i.key)).length;

  const asText = () =>
    [
      "Lista della spesa (Menga Cook)",
      ...[...toBuy, ...atHome].map((i) => `- ${i.name}: ${formatShoppingQty(i)}${i.inPantry ? " (forse ce l'hai)" : ""}`),
      ...(pantryStaples.length ? ["Da controllare in dispensa:", ...pantryStaples.map((i) => `- ${i.name}`)] : []),
    ].join("\n");

  const share = async () => {
    const text = asText();
    try {
      if (navigator.share) {
        await navigator.share({ title: "Lista della spesa", text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // User closed the share sheet.
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-muted">
          {left === 0 ? "Hai preso tutto!" : `${left} ${left === 1 ? "cosa" : "cose"} da prendere`}
        </p>
        <div className="flex gap-3 text-sm font-bold">
          {diet.checked.length > 0 && (
            <button type="button" onClick={clearChecked} className="text-muted underline">
              Azzera
            </button>
          )}
          <button type="button" onClick={share} className="text-brand underline">
            {copied ? "Copiata!" : "Condividi"}
          </button>
        </div>
      </div>

      <Group title="Da comprare" items={toBuy} checked={diet.checked} />
      {atHome.length > 0 && (
        <Group title="Forse ce l'hai già in frigo" hint="Controlla le quantità prima di uscire." items={atHome} checked={diet.checked} />
      )}
      {pantryStaples.length > 0 && (
        <Group title="Da controllare in dispensa" hint="Spezie ed erbe: ne serve poco." items={pantryStaples} checked={diet.checked} />
      )}
    </div>
  );
}

function Group({ title, hint, items, checked }: { title: string; hint?: string; items: ShoppingItem[]; checked: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      {hint && <p className="-mt-1 text-xs text-muted">{hint}</p>}
      <ul className="flex flex-col divide-y divide-line-soft rounded-md border border-line bg-card">
        {items.map((i) => {
          const done = checked.includes(i.key);
          return (
            <li key={i.key}>
              <button
                type="button"
                aria-pressed={done}
                onClick={() => toggleChecked(i.key)}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left"
              >
                <span
                  className={`flex size-6 shrink-0 items-center justify-center rounded-md border-[1.5px] ${
                    done ? "border-basil bg-basil text-white" : "border-line"
                  }`}
                  aria-hidden="true"
                >
                  {done && <CheckIcon size={14} />}
                </span>
                <span className={`min-w-0 flex-1 ${done ? "text-muted line-through" : ""}`}>
                  <span className="block text-[15px] font-bold">{i.name}</span>
                  <span className="block truncate text-xs text-muted">{i.usedIn.join(", ")}</span>
                </span>
                {i.qty !== undefined && <span className="shrink-0 text-sm font-extrabold">{formatShoppingQty(i)}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
