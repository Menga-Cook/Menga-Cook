import { allRecipes, totalMinutes, type RecipeRef } from "./school/catalog";

/** Lowercase and strip accents, so "perche" finds "perché". */
export function normalize(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

const STOPWORDS = new Set(["di", "del", "della", "e", "o", "a", "al", "da", "in", "con", "per", "il", "la", "le", "lo", "gli", "i"]);

/** Always in the kitchen: never listed as missing. */
const STAPLES = ["sale", "pepe", "olio", "acqua"];

/**
 * Rough Italian stem: drop the last vowel so singular and plural meet
 * ("zucchina"/"zucchine", "uovo"/"uova", "pomodoro"/"pomodori").
 */
function stem(word: string): string {
  return word.length > 3 ? word.replace(/[aeiou]$/, "") : word;
}

/** The meaningful words of a name, stemmed. "Petto di pollo ?" → ["pett", "poll"]. */
export function keywords(name: string): string[] {
  return normalize(name)
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map(stem);
}

/**
 * True when every keyword of `query` starts a word of `text`, allowing only a short
 * ending ("pomodor" matches "pomodorini", but "pep" does not match "peperoncino").
 */
export function nameMatches(query: string, text: string): boolean {
  const wanted = keywords(query);
  if (wanted.length === 0) return false;
  const words = normalize(text).replace(/[^a-z\s]/g, " ").split(/\s+/);
  return wanted.every((k) => words.some((w) => w.startsWith(k) && w.length - k.length <= 3));
}

function isStaple(ingredientName: string): boolean {
  const first = keywords(ingredientName)[0];
  return first !== undefined && STAPLES.some((s) => stem(s) === first);
}

export type Suggestion = {
  ref: RecipeRef;
  /** The ingredient is in the dish's name, so it is the star of the plate. */
  star: boolean;
  /** Non-staple ingredients you already have (pantry, plus the chosen one when you have it). */
  have: string[];
  /** Non-staple ingredients still to buy. */
  missing: string[];
};

export type SuggestOptions = {
  /** You already have the chosen ingredient. False when you'd buy it on purpose. Default true. */
  haveIt?: boolean;
  recipes?: RecipeRef[];
};

/** True when `ingredient` is (one of) the pantry items. */
export function inPantry(ingredient: string, pantryNames: string[]): boolean {
  return pantryNames.some((p) => nameMatches(ingredient, p) || nameMatches(p, ingredient));
}

/**
 * Recipes that use `ingredient`, best first: dishes named after it, then
 * the ones you can cook with fewer purchases, then the quickest.
 */
export function suggestRecipes(ingredient: string, pantryNames: string[] = [], options: SuggestOptions = {}): Suggestion[] {
  const { haveIt = true, recipes = allRecipes() } = options;
  if (keywords(ingredient).length === 0) return [];
  const owned = haveIt ? [ingredient, ...pantryNames] : pantryNames;
  const out: Suggestion[] = [];
  for (const ref of recipes) {
    const { recipe } = ref;
    const uses = recipe.ingredients.some((i) => nameMatches(ingredient, i.name));
    const star = nameMatches(ingredient, recipe.title);
    if (!uses && !star) continue;
    const have: string[] = [];
    const missing: string[] = [];
    for (const i of recipe.ingredients) {
      if (isStaple(i.name)) continue;
      (owned.some((o) => nameMatches(o, i.name)) ? have : missing).push(i.name);
    }
    out.push({ ref, star, have, missing });
  }
  return out.sort(
    (a, b) =>
      Number(b.star) - Number(a.star) ||
      a.missing.length - b.missing.length ||
      totalMinutes(a.ref.recipe) - totalMinutes(b.ref.recipe),
  );
}

/** Quick picks shown before you type: common ingredients the recipes use. */
export const QUICK_PICKS = [
  "Uova",
  "Zucchine",
  "Patate",
  "Pomodori",
  "Pollo",
  "Pasta",
  "Riso",
  "Salmone",
  "Limone",
  "Carote",
  "Manzo",
  "Parmigiano",
];

/**
 * Like suggestRecipes, but when the full name finds nothing ("Cosce di pollo"),
 * tries each word on its own and keeps the one with most recipes ("pollo").
 */
export function suggestWithFallback(
  ingredient: string,
  pantryNames: string[] = [],
  options: Omit<SuggestOptions, "recipes"> = {},
): { used: string; suggestions: Suggestion[] } {
  const full = suggestRecipes(ingredient, pantryNames, options);
  if (full.length > 0) return { used: ingredient, suggestions: full };
  const words = normalize(ingredient)
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w));
  let best = { used: ingredient, suggestions: full };
  if (words.length < 2) return best;
  for (const word of words) {
    const list = suggestRecipes(word, pantryNames, options);
    if (list.length > best.suggestions.length) best = { used: word, suggestions: list };
  }
  return best;
}
