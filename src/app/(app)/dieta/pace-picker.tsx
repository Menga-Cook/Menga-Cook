"use client";

import { computeTargets, PACES, weeksForPace, type DietProfile, type PaceId } from "@/lib/diet";

export type PaceChoice = { pace: PaceId | "custom"; weeks: number };

export function formatWeeks(weeks: number): string {
  if (weeks < 8) return `${weeks} ${weeks === 1 ? "settimana" : "settimane"}`;
  const months = Math.round((weeks / 4.345) * 2) / 2;
  const m = months.toLocaleString("it-IT");
  return `${weeks} settimane (circa ${m} ${months === 1 ? "mese" : "mesi"})`;
}

/** "metà aprile 2027": when you get there starting today. */
export function arrivalLabel(weeks: number, from = new Date()): string {
  const d = new Date(from.getTime() + weeks * 7 * 86400000);
  const part = d.getDate() <= 10 ? "inizio" : d.getDate() <= 20 ? "metà" : "fine";
  return `${part} ${d.toLocaleDateString("it-IT", { month: "long", year: "numeric", timeZone: "Europe/Rome" })}`;
}

/**
 * Pick how fast to reach the target: three ready paces (the balanced one is
 * the default) or your own number of weeks with a slider.
 */
export function PacePicker({
  base,
  value,
  onChange,
}: {
  base: Omit<DietProfile, "weeks" | "pace">;
  value: PaceChoice;
  onChange: (c: PaceChoice) => void;
}) {
  const diff = base.targetKg - base.weightKg;
  if (diff === 0) {
    return <p className="rounded-xl bg-basil-soft px-4 py-3 text-sm">Peso attuale e obiettivo coincidono: il piano ti aiuta a mantenere il peso.</p>;
  }
  const losing = diff < 0;
  const recommended = weeksForPace(base.weightKg, base.targetKg, "equilibrata");
  const maxWeeks = Math.max(104, recommended * 3);

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col gap-2">
        {PACES.map((p) => {
          const weeks = weeksForPace(base.weightKg, base.targetKg, p.id);
          const t = computeTargets({ ...base, weeks });
          const active = value.pace === p.id;
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ pace: p.id, weeks })}
                className={`flex w-full flex-col gap-0.5 rounded-xl border-[1.5px] px-4 py-3 text-left ${
                  active ? "border-brand bg-brand-soft" : "border-line bg-card"
                }`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className={`font-display text-lg leading-tight font-bold ${active ? "text-brand" : ""}`}>
                    {p.label}
                    {p.id === "equilibrata" && (
                      <span className="ml-2 rounded-full bg-basil px-2 py-0.5 align-middle font-sans text-[10px] font-extrabold tracking-wide text-white uppercase">
                        consigliata
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-xs font-bold text-muted">{t.dailyKcal} kcal/giorno</span>
                </span>
                <span className="text-sm">
                  <strong>{formatWeeks(weeks)}</strong> · {(losing ? p.loss : p.gain).toLocaleString("it-IT")} kg a settimana
                </span>
                <span className="text-xs text-muted">
                  {p.hint}. Arrivi verso {arrivalLabel(weeks)}.
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <details
        open={value.pace === "custom"}
        className={`rounded-xl border-[1.5px] px-4 py-3 ${value.pace === "custom" ? "border-brand bg-brand-soft" : "border-line bg-card"}`}
      >
        <summary className="cursor-pointer text-sm font-extrabold">Scegli tu il tempo</summary>
        <div className="mt-3 flex flex-col gap-2">
          <input
            type="range"
            min={1}
            max={maxWeeks}
            step={1}
            value={value.weeks}
            aria-label="Settimane per arrivare all'obiettivo"
            onChange={(e) => onChange({ pace: "custom", weeks: Number(e.target.value) })}
            className="w-full accent-[var(--color-brand)]"
          />
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Una settimana in meno"
              onClick={() => onChange({ pace: "custom", weeks: Math.max(1, value.weeks - 1) })}
              className="size-10 rounded-full border border-line bg-card text-xl font-bold"
            >
              −
            </button>
            <span className="text-center text-sm">
              <strong>{formatWeeks(value.weeks)}</strong>
              <span className="block text-xs text-muted">arrivi verso {arrivalLabel(value.weeks)}</span>
            </span>
            <button
              type="button"
              aria-label="Una settimana in più"
              onClick={() => onChange({ pace: "custom", weeks: Math.min(maxWeeks, value.weeks + 1) })}
              className="size-10 rounded-full border border-line bg-card text-xl font-bold"
            >
              +
            </button>
          </div>
        </div>
      </details>
    </div>
  );
}
