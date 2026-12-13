"use client";

import { useSyncExternalStore } from "react";
import { isAllergen } from "./allergens";
import { ACTIVITIES, foodFilter, FREE_CHOICE, generatePlan, PACES, SLOTS, type DayPlan, type DietPlan, type DietProfile, type SlotId } from "./diet";
import { getRecipe } from "./school/catalog";
import { currentMonth } from "./seasonal";

/** The user's diet (profile, weekly plan, ticked shopping items), kept in this browser. */
const STORAGE_KEY = "menga-cook:diet:v1";

export type DietState = {
  profile: DietProfile;
  plan: DietPlan;
  /** Shopping list keys already bought. */
  checked: string[];
  savedOn: string;
};

function isNum(v: unknown, min: number, max: number): v is number {
  return typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;
}

export function isProfile(p: unknown): p is DietProfile {
  if (typeof p !== "object" || p === null) return false;
  const o = p as Record<string, unknown>;
  return (
    (o.sex === "M" || o.sex === "F") &&
    isNum(o.age, 10, 110) &&
    isNum(o.heightCm, 120, 230) &&
    isNum(o.weightKg, 30, 300) &&
    isNum(o.targetKg, 30, 300) &&
    isNum(o.weeks, 1, 260) &&
    ACTIVITIES.some((a) => a.id === o.activity) &&
    (o.pace === undefined || o.pace === "custom" || PACES.some((x) => x.id === o.pace)) &&
    (o.allergies === undefined || (Array.isArray(o.allergies) && o.allergies.every(isAllergen))) &&
    (o.avoid === undefined || (Array.isArray(o.avoid) && o.avoid.every((a) => typeof a === "string"))) &&
    (o.freeMeals === undefined || o.freeMeals === 0 || o.freeMeals === 1 || o.freeMeals === 2)
  );
}

function isDay(d: unknown): d is DayPlan {
  if (typeof d !== "object" || d === null) return false;
  const o = d as Record<string, unknown>;
  // "" means no dish fits the allergies for that meal.
  return (
    SLOTS.every((s) => typeof o[s.id] === "string" && (o[s.id] === "" || o[s.id] === FREE_CHOICE || getRecipe(o[s.id] as string) !== undefined)) &&
    (o.liberi === undefined || (Array.isArray(o.liberi) && o.liberi.every((x) => SLOTS.some((s) => s.id === x))))
  );
}

/** Overridable clock, for tests. */
let now = () => Date.now();
export function setClock(fn: () => number) {
  now = fn;
}

export function parseDiet(raw: string | null): DietState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (!isProfile(data.profile)) return null;
    const plan = data.plan as Record<string, unknown> | undefined;
    const excluded = Array.isArray(plan?.excluded) ? plan.excluded.filter((s): s is string => typeof s === "string") : [];
    const days = Array.isArray(plan?.days) && plan.days.length === 7 && plan.days.every(isDay) ? (plan.days as DayPlan[]) : null;
    // A plan from another month has the wrong fruit and vegetables: make the
    // new month's one. The seed is the month, so every reload gives the same week.
    const month = currentMonth(new Date(now()));
    const fresh = !days || plan?.month !== month;
    return {
      profile: data.profile,
      plan: fresh
        ? generatePlan(new Date(now()).getFullYear() * 100 + month, excluded, foodFilter(data.profile), data.profile.freeMeals ?? 1, month)
        : { days, excluded, month },
      checked: !fresh && Array.isArray(data.checked) ? data.checked.filter((s): s is string => typeof s === "string") : [],
      savedOn: typeof data.savedOn === "string" ? data.savedOn : "",
    };
  } catch {
    return null;
  }
}

let cache: { raw: string | null; state: DietState | null } | null = null;
const listeners = new Set<() => void>();

function read(): DietState | null {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage blocked: no diet saved.
  }
  if (!cache || cache.raw !== raw) cache = { raw, state: parseDiet(raw) };
  return cache.state;
}

function write(state: DietState | null) {
  try {
    if (state) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** undefined while loading, null when no diet is saved. */
export function useDiet(): DietState | null | undefined {
  return useSyncExternalStore<DietState | null | undefined>(subscribe, read, () => undefined);
}

function sameFilter(a: DietProfile, b: DietProfile): boolean {
  const key = (p: DietProfile) => JSON.stringify([[...(p.allergies ?? [])].sort(), [...(p.avoid ?? [])].sort(), p.freeMeals ?? 1]);
  return key(a) === key(b);
}

/** Saves the profile; keeps the current plan unless asked for a new one or the allergies changed. */
export function saveProfile(profile: DietProfile, newPlan = false) {
  const current = read();
  const excluded = current?.plan.excluded ?? [];
  const keep = current && !newPlan && sameFilter(current.profile, profile);
  write({
    profile,
    plan: keep ? current.plan : generatePlan(Date.now(), excluded, foodFilter(profile), profile.freeMeals ?? 1),
    checked: keep ? current.checked : [],
    savedOn: new Date().toISOString().slice(0, 10),
  });
}

function update(fn: (s: DietState) => DietState) {
  const current = read();
  if (current) write(fn(current));
}

export function regeneratePlan() {
  update((s) => ({ ...s, plan: generatePlan(Date.now(), s.plan.excluded, foodFilter(s.profile), s.profile.freeMeals ?? 1), checked: [] }));
}

export function swapDish(day: number, slot: SlotId, slug: string) {
  update((s) => ({
    ...s,
    plan: { ...s.plan, days: s.plan.days.map((d, i) => (i === day ? { ...d, [slot]: slug } : d)) },
  }));
}

/** Never propose this dish again; every slot that had it gets another one. */
export function excludeDish(slug: string) {
  update((s) => {
    const excluded = [...new Set([...s.plan.excluded, slug])];
    const fresh = generatePlan(Date.now(), excluded, foodFilter(s.profile), s.profile.freeMeals ?? 1);
    const days = s.plan.days.map((d, i) => {
      const out = { ...d };
      for (const slot of SLOTS) if (out[slot.id] === slug) out[slot.id] = fresh.days[i][slot.id];
      return out;
    });
    return { ...s, plan: { ...s.plan, days, excluded } };
  });
}

export function restoreExcluded(slug: string) {
  update((s) => ({ ...s, plan: { ...s.plan, excluded: s.plan.excluded.filter((e) => e !== slug) } }));
}

export function toggleChecked(key: string) {
  update((s) => ({ ...s, checked: s.checked.includes(key) ? s.checked.filter((k) => k !== key) : [...s.checked, key] }));
}

export function clearChecked() {
  update((s) => ({ ...s, checked: [] }));
}

export function deleteDiet() {
  write(null);
}
