"use client";

import Link from "next/link";
import { ChefHatIcon, ChevronIcon } from "@/components/icons";
import { usePantry } from "@/lib/pantry-store";
import { daysUntil, todayIso } from "@/lib/pantry";

const COURSES = ["Primo", "Secondo", "Dal mondo"];

export default function OggiPage() {
  const items = usePantry();
  const today = todayIso();
  const soon = (items ?? []).filter((i) => daysUntil(i.expires_on, today) <= 2);
  const dateLabel =
    items === null
      ? " "
      : new Date().toLocaleDateString("it-IT", {
          weekday: "long",
          day: "numeric",
          month: "long",
          timeZone: "Europe/Rome",
        });

  return (
    <div className="flex flex-col gap-5">
      <header>
        <p className="text-xs font-semibold tracking-[0.06em] text-muted uppercase">{dateLabel}</p>
        <h1 className="font-display text-[32px] leading-tight font-bold">
          Cosa cuciniamo <em className="font-medium text-brand">oggi?</em>
        </h1>
      </header>

      {soon.length > 0 && (
        <Link
          href="/frigo"
          className="flex items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-brand bg-card px-4 py-3"
        >
          <span className="font-display text-3xl leading-none font-bold text-brand">{soon.length}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-extrabold">
              {soon.length === 1 ? "ingrediente da usare entro 2 giorni" : "ingredienti da usare entro 2 giorni"}
            </span>
            <span className="block truncate text-sm text-muted">
              {soon.slice(0, 4).map((i) => i.name).join(", ")}
            </span>
          </span>
          <ChevronIcon size={18} className="text-muted" />
        </Link>
      )}

      <section
        aria-labelledby="menu-title"
        className="flex flex-col gap-3 rounded-md border border-line bg-card px-5 pt-5 pb-4 shadow-[0_2px_0_var(--color-line)]"
      >
        <div className="text-center">
          <h2 id="menu-title" className="text-[11px] font-extrabold tracking-[0.2em] text-basil uppercase">
            Il menu di oggi
          </h2>
          <p className="font-display text-[15px] text-muted italic">pensato con quello che hai in frigo</p>
        </div>
        {COURSES.map((course) => (
          <div key={course} className="flex flex-col gap-1 border-t border-line-soft py-2">
            <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">{course}</span>
            <span className="flex items-baseline gap-1.5">
              <span className="h-4 w-2/5 rounded bg-line-soft" aria-hidden="true" />
              <span className="flex-1 -translate-y-1 border-b-[1.5px] border-dotted border-[#b9a58a]" aria-hidden="true" />
              <span className="text-xs font-bold text-muted">kcal</span>
            </span>
          </div>
        ))}
        <p className="border-t border-line-soft pt-3 text-center text-sm text-muted">
          Le ricette arrivano nel prossimo passo: qui vedrai ogni giorno tre piatti scelti per te.
        </p>
      </section>

      <Link
        href="/cerca/ingrediente"
        className="flex items-center gap-3 rounded-2xl bg-brand px-4 py-3 text-white shadow-[0_3px_0_var(--color-brand-dark)]"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/20 text-2xl" aria-hidden="true">
          🥕
        </span>
        <span className="flex-1">
          <span className="block text-xs opacity-90">Hai in mente un ingrediente?</span>
          <span className="block font-display text-[17px] leading-tight font-bold">Ti dico cosa cucinarci</span>
        </span>
        <ChevronIcon size={18} />
      </Link>

      <Link
        href="/scuola"
        className="flex items-center gap-3 rounded-2xl bg-basil px-4 py-3 text-ground"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-basil-dark">
          <ChefHatIcon size={22} />
        </span>
        <span className="flex-1">
          <span className="block text-xs opacity-85">Scuola di cucina</span>
          <span className="block font-display text-[17px]">Corso base: 11 tecniche, 23 ricette</span>
        </span>
        <ChevronIcon size={18} />
      </Link>

      <Link
        href="/frigo/aggiungi"
        className="flex h-12 items-center justify-center rounded-full bg-brand font-extrabold text-white shadow-[0_3px_0_var(--color-brand-dark)]"
      >
        Aggiungi un prodotto al frigo
      </Link>
    </div>
  );
}
