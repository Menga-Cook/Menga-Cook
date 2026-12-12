"use client";

import { useState } from "react";
import { ACTIVITIES, computeTargets, weeksForPace, type Activity, type DietProfile, type Sex } from "@/lib/diet";
import { ALLERGENS, parseAvoid, type AllergenId } from "@/lib/allergens";
import { PacePicker, type PaceChoice } from "./pace-picker";
import { WarningList } from "./warnings";

const field = "h-12 w-full rounded-xl border border-line bg-card px-3 text-base font-normal";
const label = "flex flex-col gap-1.5 text-sm font-bold";

type Draft = Record<"age" | "heightCm" | "weightKg" | "targetKg", string> & {
  sex: Sex | "";
  activity: Activity;
  choice: PaceChoice;
  allergies: AllergenId[];
  avoid: string;
  freeMeals: number;
};

function toDraft(p?: DietProfile): Draft {
  if (!p) return { sex: "", age: "", heightCm: "", weightKg: "", targetKg: "", activity: "leggera", choice: { pace: "equilibrata", weeks: 12 }, allergies: [], avoid: "", freeMeals: 1 };
  return {
    sex: p.sex,
    age: String(p.age),
    heightCm: String(p.heightCm),
    weightKg: String(p.weightKg).replace(".", ","),
    targetKg: String(p.targetKg).replace(".", ","),
    activity: p.activity,
    // Profiles saved before paces existed keep their weeks as a custom choice.
    choice: { pace: p.pace ?? "custom", weeks: p.weeks },
    allergies: p.allergies ?? [],
    avoid: (p.avoid ?? []).join(", "),
    freeMeals: p.freeMeals ?? 1,
  };
}

function num(s: string): number {
  return Number(s.trim().replace(",", "."));
}

type Body = Omit<DietProfile, "weeks" | "pace">;

/** The body data, once every field is valid; otherwise the first problem to show. */
function readBody(d: Draft): { body?: Body; error?: string } {
  if (!d.sex) return { error: "Indica il sesso: serve per calcolare il fabbisogno." };
  const age = num(d.age);
  const heightCm = num(d.heightCm);
  const weightKg = num(d.weightKg);
  const targetKg = num(d.targetKg);
  if (!(age >= 14 && age <= 100)) return { error: "Inserisci un'età tra 14 e 100 anni." };
  if (!(heightCm >= 120 && heightCm <= 230)) return { error: "Inserisci l'altezza in centimetri (es. 175)." };
  if (!(weightKg >= 35 && weightKg <= 300)) return { error: "Inserisci il peso attuale in kg." };
  if (!(targetKg >= 35 && targetKg <= 300)) return { error: "Inserisci il peso che vuoi raggiungere in kg." };
  return {
    body: { sex: d.sex, age: Math.round(age), heightCm, weightKg, targetKg, activity: d.activity, allergies: d.allergies, avoid: parseAvoid(d.avoid), freeMeals: d.freeMeals },
  };
}

/** Weeks from the chosen pace, recomputed when the weights change. */
export function withPace(body: Body, choice: PaceChoice): DietProfile {
  const weeks = choice.pace === "custom" ? choice.weeks : weeksForPace(body.weightKg, body.targetKg, choice.pace);
  return { ...body, weeks, pace: choice.pace };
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
  const body = readBody(d).body;
  const preview = body ? withPace(body, d.choice) : null;
  const targets = preview ? computeTargets(preview) : null;

  const chip = (active: boolean) =>
    `h-12 flex-1 rounded-xl border text-base font-extrabold ${active ? "border-brand bg-brand-soft text-brand" : "border-line bg-card text-muted"}`;

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const { body: b, error: err } = readBody(d);
        if (!b) return setError(err ?? "Controlla i dati.");
        onSave(withPace(b, d.choice));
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

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1.5 text-sm font-bold">Allergie, intolleranze e scelte</legend>
        <div className="flex flex-wrap gap-2">
          {ALLERGENS.map((a) => {
            const on = d.allergies.includes(a.id);
            return (
              <button
                key={a.id}
                type="button"
                aria-pressed={on}
                onClick={() => set({ allergies: on ? d.allergies.filter((x) => x !== a.id) : [...d.allergies, a.id] })}
                className={`rounded-full border px-3 py-1.5 text-sm font-bold ${on ? "border-brand bg-brand text-white" : "border-line bg-card text-ink"}`}
              >
                {on && "✕ "}
                {a.label}
              </button>
            );
          })}
        </div>
        <label className={label}>
          <span>
            Altri alimenti da escludere <span className="font-normal text-muted">(separati da virgola)</span>
          </span>
          <input value={d.avoid} onChange={(e) => set({ avoid: e.target.value })} placeholder="Es. funghi, peperoni, cipolla" className={field} />
        </label>
        <p className="text-xs text-muted">I piatti con questi ingredienti non ti verranno mai proposti. Controlla sempre le etichette dei prodotti che compri.</p>
      </fieldset>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 text-sm font-bold">Pasti liberi a settimana</legend>
        <div className="flex gap-2">
          {[0, 1, 2].map((n) => (
            <button key={n} type="button" className={chip(d.freeMeals === n)} aria-pressed={d.freeMeals === n} onClick={() => set({ freeMeals: n })}>
              {n === 0 ? "Nessuno" : n}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted">
          {d.freeMeals === 0
            ? "Nessun pasto libero: tutti i pasti seguono le calorie."
            : `Domenica a pranzo${d.freeMeals === 2 ? " e sabato a cena" : ""} ti propongo un piatto più ricco, come le tagliatelle al ragù, oppure decidi tu.`}
        </p>
      </fieldset>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 text-sm font-bold">In quanto tempo?</legend>
        {body && preview ? (
          <PacePicker base={body} value={{ pace: d.choice.pace, weeks: preview.weeks }} onChange={(choice) => set({ choice })} />
        ) : (
          <p className="rounded-xl border border-dashed border-line px-4 py-3 text-sm text-muted">
            Compila i dati qui sopra: ti propongo il tempo giusto per una dieta sana, poi puoi sceglierne una più tranquilla o più ferrea.
          </p>
        )}
      </fieldset>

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
