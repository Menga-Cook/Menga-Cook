import { recipeAllowed, type AllergenId, type FoodFilter } from "./allergens";
import { inPantry, normalize } from "./ingredient-ideas";
import { allRecipes, formatQty, getRecipe } from "./school/catalog";
import type { MealType, Recipe } from "./school/types";

/**
 * Diet maths and weekly plan. Everything here is pure, so it is tested
 * without a browser; diet-store.ts keeps the result in localStorage.
 *
 * Calories follow the Mifflin-St Jeor equation, the one most used by
 * dietitians to estimate resting energy, times an activity factor.
 * 1 kg of body fat ≈ 7700 kcal.
 */

export type Sex = "M" | "F";
export type Activity = "sedentaria" | "leggera" | "moderata" | "intensa";

export const ACTIVITIES: { id: Activity; label: string; hint: string; factor: number }[] = [
  { id: "sedentaria", label: "Sedentaria", hint: "Lavoro seduto, poco movimento", factor: 1.2 },
  { id: "leggera", label: "Leggera", hint: "Cammino o sport 1–3 volte a settimana", factor: 1.375 },
  { id: "moderata", label: "Moderata", hint: "Sport 3–5 volte a settimana", factor: 1.55 },
  { id: "intensa", label: "Intensa", hint: "Sport quasi ogni giorno o lavoro fisico", factor: 1.725 },
];

export type PaceId = "tranquilla" | "equilibrata" | "ferrea";

/** How fast to go: kg per week when losing and when gaining. "equilibrata" is the default. */
export const PACES: { id: PaceId; label: string; hint: string; loss: number; gain: number }[] = [
  { id: "tranquilla", label: "Tranquilla", hint: "Più tempo, porzioni più generose", loss: 0.5, gain: 0.25 },
  { id: "equilibrata", label: "Equilibrata", hint: "Il ritmo sano consigliato", loss: 0.75, gain: 0.35 },
  { id: "ferrea", label: "Ferrea", hint: "Più veloce, serve più forza di volontà", loss: 1, gain: 0.5 },
];

/** Weeks needed to go from weight to target at a pace. */
export function weeksForPace(weightKg: number, targetKg: number, pace: PaceId): number {
  const diff = targetKg - weightKg;
  if (diff === 0) return 1;
  const p = PACES.find((x) => x.id === pace) ?? PACES[1];
  return Math.max(1, Math.ceil(Math.abs(diff) / (diff < 0 ? p.loss : p.gain) - 0.001));
}

export type DietProfile = {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  targetKg: number;
  /** Time to reach the target, in weeks. */
  weeks: number;
  activity: Activity;
  /** The pace the weeks come from; "custom" when the user chose the weeks by hand. */
  pace?: PaceId | "custom";
  /** Allergies, intolerances and choices: recipes with these never get proposed. */
  allergies?: AllergenId[];
  /** Other foods the user doesn't eat, as typed ("funghi"). */
  avoid?: string[];
};

export function foodFilter(p: Pick<DietProfile, "allergies" | "avoid">): FoodFilter {
  return { allergies: p.allergies ?? [], avoid: p.avoid ?? [] };
}

export const KCAL_PER_KG = 7700;
/** Faster than this is not a safe pace for most people. */
export const MAX_SAFE_LOSS_PER_WEEK = 1;
export const MAX_SAFE_GAIN_PER_WEEK = 0.5;
/** Below this, without a doctor, a diet risks missing nutrients. */
export function minKcal(sex: Sex): number {
  return sex === "M" ? 1500 : 1200;
}

export type WarningLevel = "info" | "attenzione" | "stop";
export type DietWarning = { level: WarningLevel; text: string };

export type DietTargets = {
  bmr: number;
  /** Calories to keep the current weight. */
  maintenance: number;
  /** Daily calories of the plan (already raised to the safe minimum if needed). */
  dailyKcal: number;
  /** kg per week asked for: negative = losing. */
  askedPerWeek: number;
  /** kg per week with dailyKcal: what to really expect. */
  realPerWeek: number;
  /** Weeks needed at the real pace. */
  realWeeks: number;
  /** Weeks for a gentle, safe pace (0.5–0.75 kg a week). */
  safeWeeks: number;
  bmiNow: number;
  bmiTarget: number;
  warnings: DietWarning[];
};

function round(n: number, step = 1) {
  return Math.round(n / step) * step;
}

export function bmr(p: Pick<DietProfile, "sex" | "age" | "heightCm" | "weightKg">): number {
  return 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age + (p.sex === "M" ? 5 : -161);
}

export function bmi(weightKg: number, heightCm: number): number {
  const m = heightCm / 100;
  return weightKg / (m * m);
}

export function computeTargets(p: DietProfile): DietTargets {
  const base = bmr(p);
  const factor = ACTIVITIES.find((a) => a.id === p.activity)?.factor ?? 1.375;
  const maintenance = base * factor;
  const diffKg = p.targetKg - p.weightKg;
  const weeks = Math.max(1, p.weeks);
  const askedPerWeek = diffKg / weeks;
  const asked = maintenance + (diffKg * KCAL_PER_KG) / (weeks * 7);
  const floor = minKcal(p.sex);
  const warnings: DietWarning[] = [];

  if (p.age < 18) {
    warnings.push({ level: "stop", text: "Sotto i 18 anni una dieta va seguita solo da un pediatra o da un nutrizionista. Il piano qui sotto è indicativo." });
  }

  let daily = asked;
  if (diffKg < 0) {
    const pace = -askedPerWeek;
    if (pace > MAX_SAFE_LOSS_PER_WEEK) {
      warnings.push({
        level: "attenzione",
        text: `Perdere ${formatKg(pace)} a settimana è troppo veloce: oltre 1 kg a settimana si perde soprattutto acqua e muscolo, e il peso torna. Un ritmo sano è 0,5–1 kg a settimana.`,
      });
    }
    if (daily < floor) {
      daily = floor;
      warnings.push({
        level: "attenzione",
        text: `Per arrivarci nel tempo scelto dovresti mangiare ${round(asked, 10)} kcal al giorno, sotto la soglia minima di ${floor} kcal. Il piano usa ${floor} kcal: ci vorrà più tempo, ma senza rischi.`,
      });
    }
  } else if (diffKg > 0 && askedPerWeek > MAX_SAFE_GAIN_PER_WEEK) {
    daily = maintenance + (MAX_SAFE_GAIN_PER_WEEK * KCAL_PER_KG) / 7;
    warnings.push({
      level: "attenzione",
      text: `Prendere più di ${formatKg(MAX_SAFE_GAIN_PER_WEEK)} a settimana vuol dire soprattutto grasso. Il piano punta a ${formatKg(MAX_SAFE_GAIN_PER_WEEK)} a settimana.`,
    });
  }

  daily = round(daily, 10);
  const realPerWeek = ((daily - maintenance) * 7) / KCAL_PER_KG;
  const realWeeks = diffKg === 0 || Math.sign(realPerWeek) !== Math.sign(diffKg) ? 0 : Math.ceil(diffKg / realPerWeek);
  const safeWeeks = diffKg === 0 ? 0 : Math.ceil(Math.abs(diffKg) / (diffKg < 0 ? 0.75 : 0.35));
  const bmiTarget = bmi(p.targetKg, p.heightCm);
  if (bmiTarget < 18.5) {
    warnings.push({
      level: "attenzione",
      text: `Con ${formatKg(p.targetKg)} il tuo indice di massa corporea sarebbe ${bmiTarget.toFixed(1).replace(".", ",")}, sotto il normopeso (18,5). Parlane con il medico prima di puntare a questo peso.`,
    });
  }

  return {
    bmr: round(base),
    maintenance: round(maintenance, 10),
    dailyKcal: daily,
    askedPerWeek,
    realPerWeek,
    realWeeks,
    safeWeeks,
    bmiNow: bmi(p.weightKg, p.heightCm),
    bmiTarget,
    warnings,
  };
}

export function formatKg(kg: number): string {
  return `${Math.abs(kg).toLocaleString("it-IT", { maximumFractionDigits: 1 })} kg`;
}

/* ---------- Weekly plan ---------- */

export const DAYS = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];

export const SLOTS: { id: SlotId; meal: MealType; label: string; share: number }[] = [
  { id: "colazione", meal: "colazione", label: "Colazione", share: 0.2 },
  { id: "spuntino", meal: "spuntino", label: "Spuntino", share: 0.1 },
  { id: "pranzo", meal: "pranzo", label: "Pranzo", share: 0.35 },
  { id: "merenda", meal: "spuntino", label: "Merenda", share: 0.1 },
  { id: "cena", meal: "cena", label: "Cena", share: 0.25 },
];
export type SlotId = "colazione" | "spuntino" | "pranzo" | "merenda" | "cena";

/** Light side dishes added next to a second course at lunch and dinner. */
export const SIDES = ["verdure-al-vapore", "zucchine-trifolate", "insalata-di-finocchi-e-arance"];

export type DayPlan = Record<SlotId, string>;

export type DietPlan = {
  days: DayPlan[];
  /** Recipes the user doesn't want proposed. */
  excluded: string[];
};

export function dietRecipes(meal: MealType, excluded: string[] = [], filter: FoodFilter = {}): Recipe[] {
  return allRecipes()
    .map((r) => r.recipe)
    .filter((r) => r.dietMeals?.includes(meal) && r.kcalPerServing && !excluded.includes(r.slug) && recipeAllowed(r, filter));
}

/** Small deterministic PRNG, so a seed always gives the same week. */
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

function shuffle<T>(list: T[], rand: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** A varied week: each dish comes back as late as possible and lunch never equals dinner. */
export function generatePlan(seed: number, excluded: string[] = [], filter: FoodFilter = {}): DietPlan {
  const rand = rng(seed);
  const queues = new Map<SlotId, string[]>();
  const next = (slot: SlotId, avoid: string[]): string => {
    const meal = SLOTS.find((s) => s.id === slot)!.meal;
    // Disliked dishes come back only if nothing else is left; allergens never do.
    let pool = dietRecipes(meal, excluded, filter).map((r) => r.slug);
    if (pool.length === 0) pool = dietRecipes(meal, [], filter).map((r) => r.slug);
    if (pool.length === 0) return "";
    let q = queues.get(slot) ?? [];
    if (q.length === 0) q = shuffle(pool, rand);
    let i = q.findIndex((s) => !avoid.includes(s));
    if (i < 0) {
      q = [...q, ...shuffle(pool, rand)];
      i = q.findIndex((s) => !avoid.includes(s));
      if (i < 0) i = 0;
    }
    const [pick] = q.splice(i, 1);
    queues.set(slot, q);
    return pick;
  };
  const days: DayPlan[] = [];
  for (let d = 0; d < 7; d++) {
    const colazione = next("colazione", []);
    const spuntino = next("spuntino", []);
    const pranzo = next("pranzo", []);
    const merenda = next("merenda", [spuntino]);
    const cena = next("cena", [pranzo]);
    days.push({ colazione, spuntino, pranzo, merenda, cena });
  }
  return { days, excluded };
}

export type PlannedDish = {
  recipe: Recipe;
  /** Portions of the recipe to eat (1 = one serving as written). */
  portions: number;
  kcal: number;
};

export type PlannedSlot = { slot: (typeof SLOTS)[number]; target: number; dishes: PlannedDish[]; kcal: number };

function portionsFor(kcalTarget: number, perServing: number): number {
  const p = Math.round((kcalTarget / perServing) * 4) / 4;
  return Math.min(2, Math.max(0.5, p));
}

/** The dishes of one slot with portions sized to the day's calories. */
export function planSlot(slotId: SlotId, slug: string, dailyKcal: number, dayIndex: number, filter: FoodFilter = {}): PlannedSlot {
  const slot = SLOTS.find((s) => s.id === slotId)!;
  const target = dailyKcal * slot.share;
  const found = slug ? getRecipe(slug)?.recipe : undefined;
  const main = found && recipeAllowed(found, filter) ? found : undefined;
  const dishes: PlannedDish[] = [];
  if (main?.kcalPerServing) {
    let left = target;
    if (main.dish === "secondo" && (slot.meal === "pranzo" || slot.meal === "cena")) {
      const sides = SIDES.map((s) => getRecipe(s)?.recipe).filter((r): r is Recipe => !!r && recipeAllowed(r, filter));
      const side = sides[(dayIndex + (slot.meal === "cena" ? 1 : 0)) % Math.max(1, sides.length)];
      if (side?.kcalPerServing) {
        dishes.push({ recipe: side, portions: 1, kcal: side.kcalPerServing });
        left -= side.kcalPerServing;
      }
    }
    const portions = portionsFor(left, main.kcalPerServing);
    dishes.unshift({ recipe: main, portions, kcal: Math.round(portions * main.kcalPerServing) });
  }
  return { slot, target: Math.round(target), dishes, kcal: dishes.reduce((n, d) => n + d.kcal, 0) };
}

export function planDay(day: DayPlan, dailyKcal: number, dayIndex: number, filter: FoodFilter = {}): PlannedSlot[] {
  return SLOTS.map((s) => planSlot(s.id, day[s.id], dailyKcal, dayIndex, filter));
}

/** Other dishes for the same meal, closest in calories first. */
export function alternatives(slotId: SlotId, current: string, excluded: string[] = [], filter: FoodFilter = {}): Recipe[] {
  const meal = SLOTS.find((s) => s.id === slotId)!.meal;
  const kcal = getRecipe(current)?.recipe.kcalPerServing ?? 0;
  return dietRecipes(meal, excluded, filter)
    .filter((r) => r.slug !== current)
    .sort((a, b) => Math.abs((a.kcalPerServing ?? 0) - kcal) - Math.abs((b.kcalPerServing ?? 0) - kcal));
}

export function formatPortions(p: number): string {
  if (p === 1) return "1 porzione";
  if (p < 1) return `${formatQty(p)} di porzione`;
  return `${formatQty(p)} porzioni`;
}

/* ---------- Shopping list ---------- */

export type ShoppingItem = {
  key: string;
  name: string;
  /** Total for the week, undefined for "q.b." items. */
  qty?: number;
  unit?: string;
  /** Recipes that use it, for the "a cosa serve" line. */
  usedIn: string[];
  /** Something with this name is already in the pantry. */
  inPantry: boolean;
};

function roundShopping(qty: number, unit?: string): number {
  // Whole pieces: nobody buys half a zucchina for the week.
  if (!unit) return Math.ceil(qty - 0.05);
  if (unit === "g" || unit === "ml") return qty >= 100 ? Math.ceil(qty / 10) * 10 : Math.ceil(qty / 5) * 5;
  if (unit === "l") return Math.ceil(qty * 10) / 10;
  return Math.ceil(qty * 2) / 2;
}

const UNIT_ALIASES: Record<string, string> = {
  cucchiai: "cucchiaio",
  cucchiaini: "cucchiaino",
  coste: "costa",
  spicchi: "spicchio",
  foglie: "foglia",
};

/**
 * Everything to buy for the week: quantities summed across every meal and
 * scaled to the portions of the plan. Salt and pepper are left out.
 */
export function shoppingList(plan: DietPlan, dailyKcal: number, pantryNames: string[] = [], filter: FoodFilter = {}): ShoppingItem[] {
  const map = new Map<string, ShoppingItem>();
  plan.days.forEach((day, d) => {
    for (const s of planDay(day, dailyKcal, d, filter)) {
      for (const dish of s.dishes) {
        const { recipe, portions } = dish;
        for (const ing of recipe.ingredients) {
          const name = ing.name;
          const n = normalize(name).replace(/\s+fresc(o|a|i|he)$/, "");
          if (/^(sale|pepe)\b/.test(n) || /^acqua( calda| fredda)?$/.test(n)) continue;
          const unit = ing.unit ? (UNIT_ALIASES[ing.unit] ?? ing.unit) : undefined;
          const key = ing.qty === undefined ? `${n}|qb` : `${n}|${unit ?? ""}`;
          const item = map.get(key) ?? { key, name, unit, usedIn: [], inPantry: inPantry(name, pantryNames) };
          if (ing.qty !== undefined) item.qty = (item.qty ?? 0) + (ing.qty * portions) / recipe.servings;
          if (!item.usedIn.includes(recipe.title)) item.usedIn.push(recipe.title);
          map.set(key, item);
        }
      }
    }
  });
  // An ingredient listed both with and without quantity: keep the measured one.
  for (const [key, item] of map) {
    if (key.endsWith("|qb") && [...map.values()].some((o) => o !== item && o.qty !== undefined && o.key.split("|")[0] === key.split("|")[0])) {
      map.delete(key);
    }
  }
  return [...map.values()]
    .map((i) => (i.qty === undefined ? i : { ...i, qty: roundShopping(i.qty, i.unit) }))
    .sort((a, b) => Number(a.qty === undefined) - Number(b.qty === undefined) || a.name.localeCompare(b.name, "it"));
}

export function formatShoppingQty(item: ShoppingItem): string {
  if (item.qty === undefined) return "q.b.";
  if (item.unit === "g" && item.qty >= 1000) return `${formatQty(Math.round(item.qty / 100) / 10)} kg`;
  if (item.unit === "ml" && item.qty >= 1000) return `${formatQty(Math.round(item.qty / 100) / 10)} l`;
  const unit = item.unit ? ` ${pluralUnit(item.unit, item.qty)}` : "";
  return `${formatQty(item.qty)}${unit}`;
}

function pluralUnit(unit: string, qty: number): string {
  if (qty <= 1) return unit;
  const plural: Record<string, string> = { cucchiaio: "cucchiai", cucchiaino: "cucchiaini", costa: "coste", spicchio: "spicchi", foglia: "foglie" };
  return plural[unit] ?? unit;
}

/** Monday = 0 … Sunday = 6, in Italian time. */
export function todayIndex(now = new Date()): number {
  const day = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Europe/Rome" }).format(now);
  return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(day);
}
