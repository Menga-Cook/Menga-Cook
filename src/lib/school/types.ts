/**
 * Data model for the cooking school. Everything is plain static data, so a
 * new course is one more file in ./courses registered in ./catalog.ts.
 *
 * Course → Lesson (one technique each) → Recipe (practice for that technique).
 * Recipes have their own global slug so they can later be reached from search,
 * the daily menu or the fridge, not only from the course.
 */

export type TechniqueId =
  | "coltello"
  | "bollitura"
  | "brodi-risotti"
  | "rosolatura"
  | "salse"
  | "emulsioni"
  | "brasatura"
  | "frittura"
  | "forno"
  | "impasti"
  | "vapore-cartoccio"
  | "a-crudo"
  | "pasticceria"
  | "griglia";

export type Technique = {
  id: TechniqueId;
  name: string;
  /** One line shown in lists. */
  short: string;
};

/** The meals of a diet day a recipe can fill. */
export type MealType = "colazione" | "spuntino" | "pranzo" | "cena";

/** Where the dish sits in an Italian menu; "base" is a preparation used in other recipes. */
export type DishType = "colazione" | "spuntino" | "primo" | "secondo" | "piatto-unico" | "contorno" | "dolce" | "base";

export type Difficulty = "facile" | "media" | "impegnativa";

/** A video hosted by its author on YouTube, shown with the official embed. Never re-hosted. */
export type Video = {
  youtubeId: string;
  /** Title as published by the author. */
  title: string;
};

export type Source = { label: string; url?: string };

export type Ingredient = {
  name: string;
  /** For the given servings; omitted for "q.b." (quanto basta). */
  qty?: number;
  unit?: string;
  note?: string;
};

export type Step = {
  text: string;
  /** Extra advice shown under the step. */
  tip?: string;
  /** Timer hint in minutes, shown as a badge. */
  minutes?: number;
};

export type Recipe = {
  slug: string;
  title: string;
  /** One or two sentences that sell the dish. */
  intro: string;
  technique: TechniqueId;
  difficulty: Difficulty;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  /** Rough estimate per serving. */
  kcalPerServing?: number;
  dish?: DishType;
  /** Extra practice: shown apart from the lesson's core recipes and not counted in the course progress. */
  optional?: boolean;
  /** Light dish the diet plan can propose for these meals (needs kcalPerServing). */
  dietMeals?: MealType[];
  equipment: string[];
  ingredients: Ingredient[];
  steps: Step[];
  /** What this recipe teaches, linked to the lesson's technique. */
  whatYouLearn: string[];
  mistakes: string[];
  variants?: string[];
  storage?: string;
  video?: Video;
  sources?: Source[];
};

/** One entry of a guide: a cut of meat, a kind of fish… */
export type GuideItem = {
  name: string;
  /** What it is and where it comes from. */
  what: string;
  /** How to cook it best. */
  cook: string;
};

export type Lesson = {
  slug: string;
  technique: TechniqueId;
  /** Groups lessons on the course page of a guide (e.g. "Tagli", "Barbecue"). */
  section?: string;
  /** Reference list shown in the lesson, e.g. the cuts of beef. */
  guide?: { title: string; items: GuideItem[]; /** Label before each "cook" line; default "Come cuocerlo". */ cookLabel?: string };
  title: string;
  /** Short summary for the course index. */
  summary: string;
  /** Theory: paragraphs explaining the technique and why it works. */
  theory: string[];
  keyPoints: string[];
  mistakes: string[];
  /** Video demonstrating the technique itself, if any. */
  video?: Video;
  recipes: Recipe[];
};

export type Course = {
  slug: string;
  title: string;
  subtitle: string;
  description: string[];
  level: "base" | "intermedio" | "avanzato";
  /** A themed collection of optional recipes (e.g. light cooking), not a course to follow. */
  collection?: boolean;
  /** An ingredient guide (meat, fish): lessons by cut or kind, recipes with any technique. */
  guide?: "carne" | "pesce";
  lessons: Lesson[];
  sources: Source[];
};
