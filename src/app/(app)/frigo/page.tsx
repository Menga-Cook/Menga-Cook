"use client";

import Link from "next/link";
import { useState } from "react";
import { PantryTile } from "@/components/pantry-tile";
import { ArrowIcon, PlusIcon } from "@/components/icons";
import { Skeleton } from "@/components/skeleton";
import { LocalDataNote } from "@/components/local-data-note";
import { usePantry } from "@/lib/pantry-store";
import { groupByUrgency, LOCATION_LABELS, LOCATIONS, todayIso, type Location } from "@/lib/pantry";

const SECTIONS = [
  { key: "scaduto", title: "Scaduti", tone: "text-ink" },
  { key: "subito", title: "Da usare subito", tone: "text-brand" },
  { key: "settimana", title: "Questa settimana", tone: "text-warn" },
  { key: "ok", title: "Più avanti", tone: "text-basil" },
] as const;

export default function FrigoPage() {
  const all = usePantry();
  const [location, setLocation] = useState<Location | null>(null);

  const header = (
    <header className="flex items-center justify-between">
      <h1 className="font-display text-[32px] font-bold">La dispensa</h1>
      <Link
        href="/frigo/aggiungi"
        aria-label="Aggiungi prodotto"
        className="flex size-11 items-center justify-center rounded-full bg-ink text-ground"
      >
        <PlusIcon size={20} />
      </Link>
    </header>
  );

  if (all === null) {
    return (
      <div className="flex flex-col gap-5">
        {header}
        <Skeleton />
      </div>
    );
  }

  const items = location ? all.filter((i) => i.location === location) : all;
  const today = todayIso();
  const groups = groupByUrgency(items, today);
  const filters = [
    { value: null, label: "Tutti", count: all.length },
    ...LOCATIONS.map((l) => ({
      value: l,
      label: LOCATION_LABELS[l],
      count: all.filter((i) => i.location === l).length,
    })),
  ];

  return (
    <div className="flex flex-col gap-5">
      {header}

      <div role="group" aria-label="Filtra per posizione" className="flex gap-1 rounded-full bg-line-soft p-1">
        {filters.map((f) => {
          const active = location === f.value;
          return (
            <button
              key={f.label}
              type="button"
              aria-pressed={active}
              onClick={() => setLocation(f.value)}
              className={`h-9 min-w-0 flex-1 rounded-full text-[13px] ${
                active ? "bg-card font-extrabold text-ink shadow-sm" : "font-semibold text-muted"
              }`}
            >
              {f.label} <span className="font-normal">{f.count}</span>
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="rounded-md border border-line bg-card p-6 text-center shadow-[0_2px_0_var(--color-line)]">
          <p className="font-display text-lg font-bold">Il ripiano è vuoto</p>
          <p className="mt-1 text-sm text-muted">Aggiungi a mano quello che hai, oppure scansiona il frigo.</p>
          <Link
            href="/frigo/aggiungi"
            className="mt-4 inline-flex h-11 items-center rounded-full bg-brand px-5 font-extrabold text-white shadow-[0_3px_0_var(--color-brand-dark)]"
          >
            Aggiungi prodotto
          </Link>
        </div>
      ) : (
        SECTIONS.filter((s) => groups[s.key].length > 0).map((s) => (
          <section key={s.key} className="flex flex-col gap-2">
            <h2 className={`font-display text-lg font-medium italic ${s.tone}`}>{s.title}</h2>
            <ul className="grid grid-cols-2 gap-2.5 min-[400px]:grid-cols-3">
              {groups[s.key].map((item) => (
                <PantryTile key={item.id} item={item} today={today} />
              ))}
            </ul>
            <div aria-hidden="true" className="h-1.5 rounded-full bg-line" />
          </section>
        ))
      )}

      {items.length > 0 && (
        <>
          <Link
            href="/cerca"
            className="flex h-13 items-center justify-center gap-2 rounded-full bg-basil font-extrabold text-ground"
          >
            Cucina con gli avanzi <ArrowIcon size={18} />
          </Link>
          <p className="text-center text-xs text-muted">
            ~ = scadenza stimata. Tocca &quot;Usato&quot; quando finisci un prodotto. Dal menu sotto la scadenza lo sposti tra frigo, freezer e dispensa.
          </p>
        </>
      )}
      <LocalDataNote />
    </div>
  );
}
