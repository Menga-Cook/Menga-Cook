"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronIcon } from "@/components/icons";
import { Card } from "@/components/school/page-header";
import {
  alternatives,
  computeTargets,
  DAYS,
  formatKg,
  foodFilter,
  formatPortions,
  freeAlternatives,
  FREE_CHOICE,
  planDay,
  todayIndex,
  type PlannedSlot,
} from "@/lib/diet";
import {
  deleteDiet,
  excludeDish,
  regeneratePlan,
  restoreExcluded,
  saveProfile,
  swapDish,
  useDiet,
  type DietState,
} from "@/lib/diet-store";
import { ALLERGENS, type FoodFilter } from "@/lib/allergens";
import type { Recipe } from "@/lib/school/types";
import { getRecipe } from "@/lib/school/catalog";
import { currentMonth, MONTHS, outOfSeason, produceNames, seasonalProduce, seasonList } from "@/lib/seasonal";
import { DietForm, withPace } from "./diet-form";
import { arrivalLabel, formatWeeks, PacePicker } from "./pace-picker";
import { WarningList } from "./warnings";

export function DietApp() {
  const diet = useDiet();
  const [editing, setEditing] = useState(false);

  if (diet === undefined) return <div className="h-64 animate-pulse rounded-md bg-line-soft" aria-hidden="true" />;

  if (diet === null || editing) {
    return (
      <Card className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-bold">{diet ? "Modifica i tuoi dati" : "I tuoi dati"}</h2>
        <DietForm
          initial={diet?.profile}
          onCancel={diet ? () => setEditing(false) : undefined}
          onSave={(p) => {
            saveProfile(p);
            setEditing(false);
          }}
        />
      </Card>
    );
  }

  return <DietPlanView diet={diet} onEdit={() => setEditing(true)} />;
}

function DietPlanView({ diet, onEdit }: { diet: DietState; onEdit: () => void }) {
  const { profile, plan } = diet;
  const t = computeTargets(profile);
  const [day, setDay] = useState(() => Math.max(0, todayIndex()));
  const [paceOpen, setPaceOpen] = useState(false);
  const filter = foodFilter(profile);
  const month = plan.month ?? currentMonth();
  const slots = planDay(plan.days[day], t.dailyKcal, day, filter, month);
  const dayKcal = slots.reduce((n, s) => n + s.kcal, 0);
  const losing = profile.targetKg < profile.weightKg;
  const gaining = profile.targetKg > profile.weightKg;

  return (
    <div className="flex flex-col gap-5">
      <Card className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold">Il tuo obiettivo</h2>
          <button type="button" onClick={onEdit} className="text-sm font-bold text-brand underline">
            Modifica dati
          </button>
        </div>
        <p className="text-[15px] leading-relaxed">
          Da <strong>{formatKg(profile.weightKg)}</strong> a <strong>{formatKg(profile.targetKg)}</strong> in{" "}
          {formatWeeks(profile.weeks)}, verso {arrivalLabel(profile.weeks, diet.savedOn ? new Date(diet.savedOn) : undefined)}.
        </p>
        {(filter.allergies?.length || filter.avoid?.length) ? (
          <p className="-mt-1 text-sm text-muted">
            Senza:{" "}
            {[...(filter.allergies ?? []).map((id) => ALLERGENS.find((x) => x.id === id)?.label.toLowerCase() ?? id), ...(filter.avoid ?? [])].join(", ")}
          </p>
        ) : null}
        <dl className="grid grid-cols-2 gap-2">
          <Fact label="Calorie al giorno" value={`${t.dailyKcal} kcal`} strong />
          <Fact label="Ne consumi circa" value={`${t.maintenance} kcal`} />
          <Fact
            label={losing ? "Perdita prevista" : gaining ? "Aumento previsto" : "Obiettivo"}
            value={losing || gaining ? `${formatKg(t.realPerWeek)} a settimana` : "mantenere il peso"}
          />
          <Fact label="Tempo stimato" value={t.realWeeks ? `${t.realWeeks} settimane` : "—"} />
        </dl>
        <WarningList warnings={t.warnings} />
        {profile.targetKg !== profile.weightKg && (
          <>
            <button
              type="button"
              onClick={() => setPaceOpen(!paceOpen)}
              aria-expanded={paceOpen}
              className="h-11 rounded-full border-[1.5px] border-brand font-extrabold text-brand"
            >
              {paceOpen ? "Chiudi" : "Cambia il tempo"}
            </button>
            {paceOpen && (
              <PacePicker
                base={profile}
                value={{ pace: profile.pace ?? "custom", weeks: profile.weeks }}
                onChange={(choice) => saveProfile(withPace(profile, choice))}
              />
            )}
          </>
        )}
      </Card>

      <section aria-labelledby="piano" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 id="piano" className="font-display text-xl font-bold">
            Il piano della settimana
          </h2>
          <span className="text-xs font-bold text-muted">{dayKcal} kcal</span>
        </div>
        <div className="grid grid-cols-7 gap-1" role="tablist" aria-label="Giorno">
          {DAYS.map((name, i) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={i === day}
              onClick={() => setDay(i)}
              aria-label={name}
              className={`flex h-12 flex-col items-center justify-center rounded-xl border text-sm leading-none font-extrabold ${
                i === day ? "border-brand bg-brand text-white" : "border-line bg-card text-muted"
              }`}
            >
              {name.slice(0, 3)}
              <span className={`mt-1 text-[9px] font-bold ${i === todayIndex() ? "opacity-80" : "opacity-0"}`}>oggi</span>
            </button>
          ))}
        </div>
        <SeasonCard month={month} />
        <ul className="flex flex-col gap-3">
          {slots.map((s) => (
            <SlotCard key={s.slot.id} planned={s} day={day} excluded={plan.excluded} filter={filter} month={month} />
          ))}
        </ul>
      </section>

      <Link
        href="/dieta/spesa"
        className="flex items-center gap-3 rounded-2xl bg-brand px-4 py-3 text-white shadow-[0_3px_0_var(--color-brand-dark)]"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/20 text-2xl" aria-hidden="true">
          🛒
        </span>
        <span className="flex-1">
          <span className="block text-xs opacity-90">Tutto quello che serve per 7 giorni</span>
          <span className="block font-display text-[17px] leading-tight font-bold">Fammi la lista della spesa</span>
        </span>
        <ChevronIcon size={18} />
      </Link>

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={regeneratePlan}
          className="h-11 rounded-full border-[1.5px] border-brand font-extrabold text-brand"
        >
          Proponimi un&apos;altra settimana
        </button>
        {plan.excluded.length > 0 && (
          <details className="rounded-xl border border-line bg-card px-4 py-3 text-sm">
            <summary className="font-bold">Piatti che non vuoi ({plan.excluded.length})</summary>
            <ul className="mt-2 flex flex-col gap-1.5">
              {plan.excluded.map((slug) => (
                <li key={slug} className="flex items-center justify-between gap-2">
                  <span>{getRecipe(slug)?.recipe.title ?? slug}</span>
                  <button type="button" onClick={() => restoreExcluded(slug)} className="font-bold text-brand underline">
                    Riproponi
                  </button>
                </li>
              ))}
            </ul>
          </details>
        )}
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Cancellare la dieta salvata su questo dispositivo?")) deleteDiet();
          }}
          className="h-10 text-sm font-bold text-muted underline"
        >
          Cancella la dieta
        </button>
      </div>
    </div>
  );
}

function Fact({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`rounded-md border px-3 py-2 ${strong ? "border-brand bg-brand-soft" : "border-line bg-ground"}`}>
      <dt className="text-[11px] font-extrabold tracking-[0.08em] text-muted uppercase">{label}</dt>
      <dd className={`text-sm font-bold ${strong ? "text-brand" : ""}`}>{value}</dd>
    </div>
  );
}

function SeasonCard({ month }: { month: number }) {
  const { frutta, verdura } = seasonList(month);
  return (
    <details className="rounded-md border border-basil bg-card px-4 py-3 text-sm">
      <summary className="cursor-pointer font-bold">
        🍊 Di stagione a {MONTHS[month - 1]}
        <span className="block text-xs font-normal text-muted">
          Il piano usa solo frutta e verdura di stagione e si aggiorna da solo ogni mese.
        </span>
      </summary>
      <p className="mt-2">
        <strong>Frutta:</strong> {produceNames(frutta)}
      </p>
      <p className="mt-1">
        <strong>Verdura:</strong> {produceNames(verdura)}
      </p>
    </details>
  );
}

function SlotCard({
  planned,
  day,
  excluded,
  filter,
  month,
}: {
  planned: PlannedSlot;
  day: number;
  excluded: string[];
  filter: FoodFilter;
  month: number;
}) {
  const [open, setOpen] = useState(false);
  const { slot, dishes, kcal, free } = planned;
  const main = dishes[0];
  const current = main?.recipe.slug ?? "";
  const alts = free ? freeAlternatives(slot.id, current, excluded, filter) : alternatives(slot.id, current, excluded, filter, month);

  if (!main && !free) {
    return (
      <li className="rounded-md border border-dashed border-line bg-card px-4 py-3 text-sm text-muted">
        <span className="block text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">{slot.label}</span>
        Non ho ancora ricette per questo pasto compatibili con le tue esclusioni.
      </li>
    );
  }

  return (
    <li
      className={`rounded-md border px-4 py-3 shadow-[0_2px_0_var(--color-line)] ${free ? "border-sun bg-sun-soft" : "border-line bg-card"}`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
          {slot.label}
          {free && <span className="ml-2 rounded-full bg-sun px-2 py-0.5 text-[10px] text-ink">🎉 pasto libero</span>}
        </span>
        {main && <span className="text-xs font-bold text-muted">~{kcal} kcal</span>}
      </div>
      {main ? (
        <ul className="mt-1 flex flex-col gap-1">
          {dishes.map((d, i) => (
            <li key={d.recipe.slug}>
              <Link href={`/scuola/ricette/${d.recipe.slug}`} className="flex items-center gap-2">
                <span className="min-w-0 flex-1">
                  <span className={`block leading-tight ${i === 0 ? "font-display text-lg font-bold" : "text-[15px]"}`}>
                    {i > 0 && "+ "}
                    {d.recipe.title}
                  </span>
                  <span className="block text-xs text-muted">
                    {formatPortions(d.portions)} · {d.kcal} kcal
                  </span>
                  <SeasonNote recipe={d.recipe} month={month} />
                </span>
                <ChevronIcon size={16} className="shrink-0 text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 font-display text-lg leading-tight font-bold">Decidi tu cosa mangiare</p>
      )}
      {free && (
        <p className="mt-1 text-xs text-muted">
          Una volta a settimana ci sta: goditelo senza pesare nulla, il resto della settimana compensa.
        </p>
      )}
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 border-t border-line-soft pt-2 text-sm font-bold">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="text-brand">
          {open ? "Chiudi" : "Cambia piatto"}
        </button>
        {free && main && (
          <button type="button" onClick={() => swapDish(day, slot.id, FREE_CHOICE)} className="text-muted">
            Decido io
          </button>
        )}
        {main && (
          <button type="button" onClick={() => excludeDish(main.recipe.slug)} className="text-muted">
            Non mi piace
          </button>
        )}
      </div>
      {open && (
        <ul className="mt-2 flex flex-col gap-1.5">
          {alts.length === 0 && <li className="text-sm text-muted">Non ci sono altri piatti per questo pasto.</li>}
          {alts.map((r) => (
            <li key={r.slug}>
              <button
                type="button"
                onClick={() => {
                  swapDish(day, slot.id, r.slug);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-line-soft bg-ground px-3 py-2 text-left"
              >
                <span className="text-[15px] font-bold">
                  {r.title}
                  {outOfSeason(r, month).length > 0 && (
                    <span className="block text-[11px] font-normal text-muted">fuori stagione: {produceNames(outOfSeason(r, month)).toLowerCase()}</span>
                  )}
                </span>
                <span className="shrink-0 text-xs text-muted">{r.kcalPerServing} kcal/porz.</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function SeasonNote({ recipe, month }: { recipe: Recipe; month: number }) {
  const off = outOfSeason(recipe, month);
  if (off.length) return <span className="block text-xs text-muted">fuori stagione: {produceNames(off).toLowerCase()}</span>;
  const now = seasonalProduce(recipe, month);
  if (!now.length) return null;
  return <span className="block text-xs font-bold text-basil">🌱 di stagione: {produceNames(now).toLowerCase()}</span>;
}
