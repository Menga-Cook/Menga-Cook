"use client";

import { computeTargets, weeksForPace, type DietProfile, type PaceId } from "@/lib/diet";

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
 * How long to take: starts on the healthy recommended time (0,75 kg a week)
 * and a slider makes it shorter or longer.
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
  const recommended = weeksForPace(base.weightKg, base.targetKg, "equilibrata");
  const maxWeeks = Math.max(104, recommended * 3);
  const weeks = value.weeks;
  const isRecommended = weeks === recommended;
  const t = computeTargets({ ...base, weeks });
  const perWeek = Math.abs(diff) / weeks;
  const set = (w: number) => {
    const clamped = Math.min(maxWeeks, Math.max(1, w));
    onChange(clamped === recommended ? { pace: "equilibrata", weeks: clamped } : { pace: "custom", weeks: clamped });
  };

  return (
    <div className={`flex flex-col gap-3 rounded-xl border-[1.5px] px-4 py-3 ${isRecommended ? "border-basil bg-basil-soft" : "border-brand bg-brand-soft"}`}>
      <div>
        <p className="flex flex-wrap items-center gap-2 font-display text-lg leading-tight font-bold">
          {formatWeeks(weeks)}
          {isRecommended && (
            <span className="rounded-full bg-basil px-2 py-0.5 font-sans text-[10px] font-extrabold tracking-wide text-white uppercase">
              consigliato
            </span>
          )}
        </p>
        <p className="text-sm">
          Arrivi verso <strong>{arrivalLabel(weeks)}</strong> · {perWeek.toLocaleString("it-IT", { maximumFractionDigits: 2 })} kg a settimana ·{" "}
          {t.dailyKcal} kcal al giorno
        </p>
        {isRecommended && <p className="mt-1 text-xs text-muted">È il tempo giusto per {diff < 0 ? "dimagrire" : "aumentare"} in modo sano con i tuoi dati.</p>}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Una settimana in meno"
          onClick={() => set(weeks - 1)}
          className="size-10 shrink-0 rounded-full border border-line bg-card text-xl font-bold"
        >
          −
        </button>
        <input
          type="range"
          min={1}
          max={maxWeeks}
          step={1}
          value={weeks}
          aria-label="Settimane per arrivare all'obiettivo"
          onChange={(e) => set(Number(e.target.value))}
          className="min-w-0 flex-1 accent-[var(--color-brand)]"
        />
        <button
          type="button"
          aria-label="Una settimana in più"
          onClick={() => set(weeks + 1)}
          className="size-10 shrink-0 rounded-full border border-line bg-card text-xl font-bold"
        >
          +
        </button>
      </div>
      <div className="-mt-2 flex justify-between px-12 text-[11px] font-bold text-muted">
        <span>più veloce</span>
        <span>più calmo</span>
      </div>

      {!isRecommended && (
        <button type="button" onClick={() => set(recommended)} className="self-start text-sm font-bold text-basil underline">
          Torna al tempo consigliato ({recommended} settimane)
        </button>
      )}
    </div>
  );
}
