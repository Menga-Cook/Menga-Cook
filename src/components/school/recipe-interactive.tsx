"use client";

import { useState } from "react";
import { CheckIcon, ClockIcon } from "@/components/icons";
import { formatQty, scaleQty } from "@/lib/school/catalog";
import { setCooked, useCooked } from "@/lib/school/progress";
import type { Ingredient, Step } from "@/lib/school/types";

export function Ingredients({ items, servings }: { items: Ingredient[]; servings: number }) {
  const [people, setPeople] = useState(servings);
  const btn =
    "flex size-9 items-center justify-center rounded-full border border-line bg-card text-lg font-extrabold disabled:opacity-40";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold">Ingredienti</h2>
        <div className="flex items-center gap-2" role="group" aria-label="Numero di persone">
          <button type="button" className={btn} onClick={() => setPeople((p) => p - 1)} disabled={people <= 1} aria-label="Una persona in meno">
            −
          </button>
          <span className="min-w-16 text-center text-sm font-extrabold" aria-live="polite">
            {people} {people === 1 ? "persona" : "persone"}
          </span>
          <button type="button" className={btn} onClick={() => setPeople((p) => p + 1)} disabled={people >= 20} aria-label="Una persona in più">
            +
          </button>
        </div>
      </div>
      <ul className="flex flex-col">
        {items.map((ing) => (
          <li key={ing.name} className="flex items-baseline gap-3 border-b border-line-soft py-2 last:border-0">
            <span className="w-24 shrink-0 text-right text-[15px] font-extrabold text-brand">
              {ing.qty !== undefined ? `${formatQty(scaleQty(ing.qty, servings, people))}${ing.unit ? ` ${ing.unit}` : ""}` : "q.b."}
            </span>
            <span className="min-w-0 flex-1 text-[15px] leading-snug">
              {ing.name}
              {ing.note && <span className="block text-xs text-muted">{ing.note}</span>}
            </span>
          </li>
        ))}
      </ul>
      {people !== servings && (
        <p className="text-xs text-muted">Quantità ricalcolate per {people} {people === 1 ? "persona" : "persone"}: i tempi di cottura possono cambiare un po&apos;.</p>
      )}
    </div>
  );
}

export function Steps({ steps }: { steps: Step[] }) {
  const [done, setDone] = useState<number[]>([]);
  const toggle = (i: number) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));

  return (
    <ol className="flex flex-col gap-3">
      {steps.map((step, i) => {
        const checked = done.includes(i);
        return (
          <li key={i} className="flex gap-3">
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={checked}
              aria-label={checked ? `Passo ${i + 1} fatto, tocca per annullare` : `Segna il passo ${i + 1} come fatto`}
              className={`flex size-9 shrink-0 items-center justify-center rounded-full font-display text-base font-bold ${
                checked ? "bg-basil text-white" : "bg-brand-soft text-brand"
              }`}
            >
              {checked ? <CheckIcon size={18} /> : i + 1}
            </button>
            <div className={`flex min-w-0 flex-1 flex-col gap-1.5 pt-1 ${checked ? "opacity-55" : ""}`}>
              <p className="text-[15px] leading-relaxed">{step.text}</p>
              {step.minutes !== undefined && (
                <span className="flex w-fit items-center gap-1 rounded-full bg-warn-soft px-2 py-0.5 text-xs font-extrabold text-warn">
                  <ClockIcon size={13} /> {step.minutes} min
                </span>
              )}
              {step.tip && (
                <p className="rounded-md bg-basil-soft px-3 py-2 text-sm leading-snug text-basil-dark">
                  <strong>Consiglio:</strong> {step.tip}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function CookedButton({ slug }: { slug: string }) {
  const cooked = useCooked();
  if (cooked === null) return <div className="h-12" />;
  const isCooked = cooked.includes(slug);
  return (
    <button
      type="button"
      onClick={() => setCooked(slug, !isCooked)}
      aria-pressed={isCooked}
      className={`flex h-12 items-center justify-center gap-2 rounded-full font-extrabold ${
        isCooked
          ? "border-[1.5px] border-basil bg-basil-soft text-basil-dark"
          : "bg-brand text-white shadow-[0_3px_0_var(--color-brand-dark)]"
      }`}
    >
      {isCooked ? (
        <>
          <CheckIcon size={18} /> Fatta! Tocca per annullare
        </>
      ) : (
        "L'ho cucinata"
      )}
    </button>
  );
}
