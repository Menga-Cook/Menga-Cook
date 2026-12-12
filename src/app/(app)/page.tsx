"use client";

import Link from "next/link";
import { ChefHatIcon, ChevronIcon } from "@/components/icons";
import { usePantry } from "@/lib/pantry-store";
import { daysUntil, todayIso } from "@/lib/pantry";
import { computeTargets } from "@/lib/diet";
import { useDiet } from "@/lib/diet-store";
import { TodayMenu } from "./today-menu";

export default function OggiPage() {
  const items = usePantry();
  const diet = useDiet();
  const dailyKcal = diet ? computeTargets(diet.profile).dailyKcal : 0;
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

      <TodayMenu />

      <Link
        href="/dieta"
        className="flex items-center gap-3 rounded-2xl border-[1.5px] border-basil bg-card px-4 py-3"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-basil-soft text-2xl" aria-hidden="true">
          🥗
        </span>
        <span className="flex-1">
          <span className="block text-xs text-muted">{diet ? `${dailyKcal} kcal al giorno` : "Età, peso e obiettivo"}</span>
          <span className="block font-display text-[17px] leading-tight font-bold">
            {diet ? "La tua dieta della settimana" : "Crea la tua dieta personalizzata"}
          </span>
        </span>
        <ChevronIcon size={18} className="text-muted" />
      </Link>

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
          <span className="block font-display text-[17px]">Corsi base, intermedio e avanzato</span>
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
