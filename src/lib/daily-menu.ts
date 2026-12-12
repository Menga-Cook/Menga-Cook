import { nameMatches } from "./ingredient-ideas";
import { allRecipes } from "./school/catalog";
import type { DishType, Recipe } from "./school/types";

export type MenuCourse = { label: string; recipe: Recipe; uses: string[] };

const COURSES: { label: string; dishes: DishType[] }[] = [
  { label: "Primo", dishes: ["primo", "piatto-unico"] },
  { label: "Secondo", dishes: ["secondo"] },
  { label: "Contorno", dishes: ["contorno"] },
];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Three dishes for today: a first course, a second and a side. Recipes that
 * use what you have (expiring products count double) come first; the date
 * breaks ties, so the menu changes every day but stays the same all day.
 */
export function dailyMenu(dateIso: string, pantry: { name: string; expiringSoon?: boolean }[] = []): MenuCourse[] {
  const recipes = allRecipes().map((r) => r.recipe);
  const used = new Set<string>();
  return COURSES.flatMap(({ label, dishes }) => {
    const scored = recipes
      .filter((r) => r.dish && dishes.includes(r.dish) && !used.has(r.slug))
      .map((recipe) => {
        const uses = pantry.filter((p) => recipe.ingredients.some((i) => nameMatches(p.name, i.name)));
        const score = uses.reduce((n, p) => n + (p.expiringSoon ? 2 : 1), 0);
        return { recipe, uses: uses.map((p) => p.name), score, tie: hash(`${dateIso}:${recipe.slug}`) };
      })
      .sort((a, b) => b.score - a.score || a.tie - b.tie);
    const pick = scored[0];
    if (!pick) return [];
    used.add(pick.recipe.slug);
    return [{ label, recipe: pick.recipe, uses: pick.uses }];
  });
}
