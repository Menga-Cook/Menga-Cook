"use client";

import { useState } from "react";
import { ACTIVITIES, computeTargets, type Activity, type DietProfile, type Sex } from "@/lib/diet";
import { WarningList } from "./warnings";

const field = "h-12 w-full rounded-xl border border-line bg-card px-3 text-base font-normal";
const label = "flex flex-col gap-1.5 text-sm font-bold";

type Draft = Record<"age" | "heightCm" | "weightKg" | "targetKg" | "time", string> & {
  sex: Sex | "";
  unit: "settimane" | "mesi";
  activity: Activity;
};

function toDraft(p?: DietProfile): Draft {
  if (!p) return { sex: "", age: "", heightCm: "", weightKg: "", targetKg: "", time: "", unit: "mesi", activity: "leggera" };
  const months = p.weeks >= 4 && Math.round(Math.round(p.weeks / 4.345) * 4.345) === p.weeks;
  return {
    sex: p.sex,
    age: String(p.age),
    heightCm: String(p.heightCm),
    weightKg: String(p.weightKg),
    targetKg: String(p.targetKg),
    time: months ? String(Math.round(p.weeks / 4.345)) : String(p.weeks),
    unit: months ? "mesi" : "settimane",
    activity: p.activity,
  };
}

function num(s: string): number {
  return Number(s.replace(",", "."));
}

/** Validates the draft; returns the profile or the first problem to show. */
export function readDraft(d: Draft): { profile?: DietProfile; error?: string } {
  if (!d.sex) return { error: "Indica il sesso: serve per calcolare il fabbisogno." };
  const age = num(d.age);
  const heightCm = num(d.heightCm);
  const weightKg = num(d.weightKg);
  const targetKg = num(d.targetKg);
  const time = num(d.time);
  if (!(age >= 14 && age <= 100)) return { error: "Inserisci un'età tra 14 e 100 anni." };
  if (!(heightCm >= 120 && heightCm <= 230)) return { error: "Inserisci l'altezza in centimetri (es. 175)." };
  if (!(weightKg >= 35 && weightKg <= 300)) return { error: "Inserisci il peso attuale in kg." };
  if (!(targetKg >= 35 && targetKg <= 300)) return { error: "Inserisci il peso che vuoi raggiungere in kg." };
  if (!(time > 0)) return { error: "Indica in quanto tempo vuoi arrivarci." };
  const weeks = Math.max(1, Math.round(d.unit === "mesi" ? time * 4.345 : time));
  if (weeks > 260) return { error: "Scegli un tempo entro 5 anni." };
  return { profile: { sex: d.sex, age: Math.round(age), heightCm, weightKg, targetKg, weeks, activity: d.activity } };
}

export function DietForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: DietProfile;
  onSave: (p: DietProfile) => void;
  onCancel?: () => void;
}) {
  const [d, setD] = useState<Draft>(() => toDraft(initial));
  const [error, setError] = useState<string | null>(null);
  const set = (patch: Partial<Draft>) => {
    setD((prev) => ({ ...prev, ...patch }));
    setError(null);
  };
  const preview = readDraft(d).profile;
  const targets = preview ? computeTargets(preview) : null;

  const chip = (active: boolean) =>
    `h-12 flex-1 rounded-xl border text-base font-extrabold ${active ? "border-brand bg-brand-soft text-brand" : "border-line bg-card text-muted"}`;

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const { profile, error: err } = readDraft(d);
        if (!profile) return setError(err ?? "Controlla i dati.");
        onSave(profile);
      }}
    >
      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 text-sm font-bold">Sesso</legend>
        <div className="flex gap-2">
          <button type="button" className={chip(d.sex === "F")} aria-pressed={d.sex === "F"} onClick={() => set({ sex: "F" })}>
            Donna
          </button>
          <button type="button" className={chip(d.sex === "M")} aria-pressed={d.sex === "M"} onClick={() => set({ sex: "M" })}>
            Uomo
          </button>
        </div>
      </fieldset>

      <div className="grid grid-cols-2 gap-3">
        <label className={label}>
          Età
          <input inputMode="numeric" placeholder="anni" value={d.age} onChange={(e) => set({ age: e.target.value })} className={field} />
        </label>
        <label className={label}>
          Altezza
          <input inputMode="numeric" placeholder="cm" value={d.heightCm} onChange={(e) => set({ heightCm: e.target.value })} className={field} />
        </label>
        <label className={label}>
          Peso attuale
          <input inputMode="decimal" placeholder="kg" value={d.weightKg} onChange={(e) => set({ weightKg: e.target.value })} className={field} />
        </label>
        <label className={label}>
          Peso obiettivo
          <input inputMode="decimal" placeholder="kg" value={d.targetKg} onChange={(e) => set({ targetKg: e.target.value })} className={field} />
        </label>
      </div>

      <div className={label}>
        <span>In quanto tempo?</span>
        <div className="flex gap-2">
          <input
            aria-label="Tempo per raggiungere l'obiettivo"
            inputMode="numeric"
            placeholder="es. 3"
            value={d.time}
            onChange={(e) => set({ time: e.target.value })}
            className={`${field} flex-1`}
          />
          <select
            aria-label="Unità di tempo"
            value={d.unit}
            onChange={(e) => set({ unit: e.target.value as Draft["unit"] })}
            className={`${field} w-36`}
          >
            <option value="settimane">settimane</option>
            <option value="mesi">mesi</option>
          </select>
        </div>
      </div>

      <label className={label}>
        Attività fisica
        <select value={d.activity} onChange={(e) => set({ activity: e.target.value as Activity })} className={field}>
          {ACTIVITIES.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}: {a.hint.toLowerCase()}
            </option>
          ))}
        </select>
      </label>
      <p className="-mt-2 text-xs text-muted">L&apos;altezza e l&apos;attività servono per calcolare quante calorie consumi in un giorno.</p>

      {targets && (
        <div className="flex flex-col gap-2 rounded-xl bg-sun-soft px-4 py-3">
          <p className="text-sm">
            Anteprima: <strong>{targets.dailyKcal} kcal al giorno</strong> (ne consumi circa {targets.maintenance}).
          </p>
          <WarningList warnings={targets.warnings} compact />
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-xl bg-alert-soft px-3 py-2 text-sm text-alert">
          {error}
        </p>
      )}

      <button type="submit" className="h-12 rounded-full bg-brand font-extrabold text-white shadow-[0_3px_0_var(--color-brand-dark)]">
        {initial ? "Salva le modifiche" : "Crea la mia dieta"}
      </button>
      {onCancel && (
        <button type="button" onClick={onCancel} className="h-11 rounded-full border border-line font-bold text-muted">
          Annulla
        </button>
      )}
    </form>
  );
}
