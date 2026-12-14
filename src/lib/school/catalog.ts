import { avanzato } from "./courses/avanzato";
import { carne } from "./courses/carne";
import { pesce } from "./courses/pesce";
import { cucinaLeggera } from "./courses/cucina-leggera";
import { intermedio } from "./courses/intermedio";
import { fondamenti } from "./courses/fondamenti";
import type { Course, Lesson, Recipe, Technique, TechniqueId } from "./types";

/** Add new courses here. Order is the order shown in the school. */
export const COURSES: Course[] = [fondamenti, intermedio, avanzato, cucinaLeggera, carne, pesce];

/** Courses to follow in order; collections of optional recipes are listed apart. */
export function mainCourses(): Course[] {
  return COURSES.filter((c) => !c.collection);
}

/** Themed collections of optional recipes (not the meat and fish guides). */
export function collections(): Course[] {
  return COURSES.filter((c) => c.collection && !c.guide);
}

/** Ingredient guides: meat by cut (with barbecue), fish by kind. */
export function guides(): Course[] {
  return COURSES.filter((c) => c.guide);
}

/** Core recipes of a lesson (what the course asks you to cook). */
export function coreRecipes(lesson: Lesson): Recipe[] {
  return lesson.recipes.filter((r) => !r.optional);
}

/**
 * Optional practice for a lesson: its own optional recipes, then recipes with the
 * same technique from the collections (e.g. light cooking).
 */
export function optionalRecipes(lesson: Lesson): Recipe[] {
  const own = lesson.recipes.filter((r) => r.optional);
  const fromCollections = collections().flatMap((c) => c.lessons.filter((l) => l.technique === lesson.technique).flatMap((l) => l.recipes));
  return [...own, ...fromCollections.filter((r) => !own.includes(r))];
}

export const TECHNIQUES: Technique[] = [
  { id: "coltello", name: "Tagli col coltello", short: "Brunoise, julienne, dadolata" },
  { id: "bollitura", name: "Bollitura", short: "Pasta, uova, acqua di cottura" },
  { id: "brodi-risotti", name: "Brodi e risotti", short: "Estrazione lenta, mantecatura" },
  { id: "rosolatura", name: "Rosolare e saltare", short: "Crosticina dorata, padella calda" },
  { id: "salse", name: "Sughi e salse", short: "Riduzione e roux" },
  { id: "emulsioni", name: "Emulsioni", short: "Maionese, creme di formaggio" },
  { id: "brasatura", name: "Brasare e stufare", short: "Cotture lunghe e morbide" },
  { id: "frittura", name: "Frittura", short: "Olio, pastella, impanatura" },
  { id: "forno", name: "Forno", short: "Arrosti e verdure croccanti" },
  { id: "impasti", name: "Impasti", short: "Pasta fresca e gnocchi" },
  { id: "vapore-cartoccio", name: "Vapore e cartoccio", short: "Cotture leggere" },
  { id: "a-crudo", name: "A crudo", short: "Yogurt, insalate, creme" },
  { id: "pasticceria", name: "Pasticceria", short: "Creme, cotture dolci, dessert" },
  { id: "griglia", name: "Griglia e barbecue", short: "Brace diretta, indiretta, affumicatura" },
];

export type RecipeRef = { recipe: Recipe; lesson: Lesson; course: Course };

export function getTechnique(id: string): Technique | undefined {
  return TECHNIQUES.find((t) => t.id === id);
}

export function getCourse(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function getLesson(courseSlug: string, lessonSlug: string): { course: Course; lesson: Lesson } | undefined {
  const course = getCourse(courseSlug);
  const lesson = course?.lessons.find((l) => l.slug === lessonSlug);
  return course && lesson ? { course, lesson } : undefined;
}

export function allRecipes(): RecipeRef[] {
  return COURSES.flatMap((course) =>
    course.lessons.flatMap((lesson) => lesson.recipes.map((recipe) => ({ recipe, lesson, course }))),
  );
}

export function getRecipe(slug: string): RecipeRef | undefined {
  return allRecipes().find((r) => r.recipe.slug === slug);
}

export function recipesByTechnique(id: TechniqueId): RecipeRef[] {
  return allRecipes().filter((r) => r.recipe.technique === id);
}

/** Lessons from every course that teach this technique. */
export function lessonsByTechnique(id: TechniqueId): { course: Course; lesson: Lesson }[] {
  return COURSES.flatMap((course) => course.lessons.filter((l) => l.technique === id).map((lesson) => ({ course, lesson })));
}

/** Scales an ingredient quantity for a different number of servings, rounded for the kitchen. */
export function scaleQty(qty: number, from: number, to: number): number {
  if (from === to) return qty;
  const v = (qty * to) / from;
  if (v >= 20) return Math.round(v / 5) * 5;
  if (v >= 5) return Math.round(v);
  return Math.round(v * 4) / 4;
}

export function formatQty(v: number): string {
  const whole = Math.floor(v);
  const frac = v - whole;
  const fracLabel = frac === 0.25 ? "¼" : frac === 0.5 ? "½" : frac === 0.75 ? "¾" : "";
  if (fracLabel) return whole === 0 ? fracLabel : `${whole}${fracLabel}`;
  return v.toLocaleString("it-IT", { maximumFractionDigits: 2 });
}

export function totalMinutes(r: Recipe): number {
  return r.prepMinutes + r.cookMinutes;
}

export function formatMinutes(m: number): string {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return rest ? `${h} h ${rest} min` : `${h} h`;
}
