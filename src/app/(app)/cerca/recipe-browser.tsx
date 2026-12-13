"use client";

import { useMemo, useState } from "react";
import { RecipeCard } from "@/components/school/recipe-card";
import { allRecipes, getTechnique, TECHNIQUES, totalMinutes } from "@/lib/school/catalog";
import type { TechniqueId } from "@/lib/school/types";
import { ALLERGENS, recipeAllowed, type AllergenId } from "@/lib/allergens";
import { currentMonth, outOfSeason } from "@/lib/seasonal";

const TIME_LIMITS = [
  { label: "Tutti i tempi", max: Infinity },
  { label: "Fino a 30 min", max: 30 },
  { label: "Fino a 1 ora", max: 60 },
];

const KCAL_LIMITS = [
  { label: "Tutte le calorie", max: Infinity },
  { label: "Fino a 400 kcal", max: 400 },
  { label: "Fino a 600 kcal", max: 600 },
];

/** Lowercase and strip accents, so "perche" finds "perché". */
function normalize(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function RecipeBrowser() {
  const recipes = useMemo(() => allRecipes().sort((a, b) => a.recipe.title.localeCompare(b.recipe.title, "it")), []);
  const techniques = useMemo(() => TECHNIQUES.map((t) => t.id).filter((id) => recipes.some((r) => r.recipe.technique === id)), [recipes]);

  const [query, setQuery] = useState("");
  const [technique, setTechnique] = useState<TechniqueId | null>(null);
  const [time, setTime] = useState(0);
  const [kcal, setKcal] = useState(0);
  const [dietOnly, setDietOnly] = useState(false);
  const [seasonOnly, setSeasonOnly] = useState(false);
  const month = useMemo(() => currentMonth(), []);
  const [without, setWithout] = useState<AllergenId | "">("");

  const words = normalize(query).split(/\s+/).filter(Boolean);
  const shown = recipes.filter(({ recipe }) => {
    if (technique && recipe.technique !== technique) return false;
    if (dietOnly && !recipe.dietMeals?.length) return false;
    if (seasonOnly && outOfSeason(recipe, month).length > 0) return false;
    if (without && !recipeAllowed(recipe, { allergies: [without] })) return false;
    if (totalMinutes(recipe) > TIME_LIMITS[time].max) return false;
    if (KCAL_LIMITS[kcal].max !== Infinity && (recipe.kcalPerServing ?? Infinity) > KCAL_LIMITS[kcal].max) return false;
    if (words.length === 0) return true;
    const haystack = normalize([recipe.title, ...recipe.ingredients.map((i) => i.name)].join(" "));
    return words.every((w) => haystack.includes(w));
  });

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-3 py-1.5 text-sm font-bold ${
      active ? "border-brand bg-brand text-white" : "border-line bg-card text-ink"
    }`;

  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5">
        <span className="sr-only">Cerca per nome o ingrediente</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca: salmone, uova, pasta…"
          className="h-12 rounded-full border border-line bg-card px-5 text-[15px] outline-none focus:border-brand"
        />
      </label>

      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1" role="group" aria-label="Tecnica">
        <button type="button" className={chip(dietOnly)} aria-pressed={dietOnly} onClick={() => setDietOnly(!dietOnly)}>
          🥗 Per la dieta
        </button>
        <button
          type="button"
          className={chip(seasonOnly)}
          aria-pressed={seasonOnly}
          onClick={() => setSeasonOnly(!seasonOnly)}
        >
          🍊 Di stagione
        </button>
        <button type="button" className={chip(technique === null)} aria-pressed={technique === null} onClick={() => setTechnique(null)}>
          Tutte
        </button>
        {techniques.map((id) => (
          <button
            key={id}
            type="button"
            className={chip(technique === id)}
            aria-pressed={technique === id}
            onClick={() => setTechnique(technique === id ? null : id)}
          >
            {getTechnique(id)?.name ?? id}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <select
          value={time}
          onChange={(e) => setTime(Number(e.target.value))}
          aria-label="Tempo totale"
          className="h-9 rounded-full border border-line bg-card px-3 text-sm font-bold"
        >
          {TIME_LIMITS.map((t, i) => (
            <option key={t.label} value={i}>
              {t.label}
            </option>
          ))}
        </select>
        <select
          value={kcal}
          onChange={(e) => setKcal(Number(e.target.value))}
          aria-label="Calorie a porzione"
          className="h-9 rounded-full border border-line bg-card px-3 text-sm font-bold"
        >
          {KCAL_LIMITS.map((k, i) => (
            <option key={k.label} value={i}>
              {k.label}
            </option>
          ))}
        </select>
        <select
          value={without}
          onChange={(e) => setWithout(e.target.value as AllergenId | "")}
          aria-label="Senza allergene"
          className="h-9 rounded-full border border-line bg-card px-3 text-sm font-bold"
        >
          <option value="">Nessuna esclusione</option>
          {ALLERGENS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.id === "carne" ? "Vegetariane" : `Senza ${a.label.toLowerCase()}`}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm text-muted" aria-live="polite">
        {shown.length} {shown.length === 1 ? "ricetta" : "ricette"}
      </p>

      {shown.length > 0 ? (
        <ul className="flex flex-col gap-2.5">
          {shown.map(({ recipe }) => (
            <RecipeCard key={recipe.slug} recipe={recipe} subtitle={getTechnique(recipe.technique)?.name} />
          ))}
        </ul>
      ) : (
        <p className="rounded-md border border-dashed border-line px-4 py-6 text-center text-sm text-muted">
          Nessuna ricetta con questi filtri. Prova a togliere qualche parola o filtro.
        </p>
      )}
    </div>
  );
}
