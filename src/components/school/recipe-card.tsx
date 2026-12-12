"use client";

import Link from "next/link";
import { CheckIcon, ChevronIcon, ClockIcon } from "@/components/icons";
import { formatMinutes, totalMinutes } from "@/lib/school/catalog";
import { useCooked } from "@/lib/school/progress";
import type { Recipe } from "@/lib/school/types";

export function RecipeCard({ recipe, subtitle }: { recipe: Recipe; subtitle?: string }) {
  const cooked = useCooked()?.includes(recipe.slug) ?? false;
  return (
    <li>
      <Link
        href={`/scuola/ricette/${recipe.slug}`}
        className="flex items-center gap-3 rounded-md border border-line bg-card px-4 py-3 shadow-[0_2px_0_var(--color-line)]"
      >
        <span className="min-w-0 flex-1">
          {subtitle && <span className="block text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">{subtitle}</span>}
          <span className="block font-display text-lg leading-tight font-bold">{recipe.title}</span>
          <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-1">
              <ClockIcon size={14} />
              {formatMinutes(totalMinutes(recipe))}
            </span>
            <span className="capitalize">{recipe.difficulty}</span>
            {recipe.kcalPerServing && <span>{recipe.kcalPerServing} kcal</span>}
            {recipe.dietMeals?.length ? <span className="font-extrabold text-basil">🥗 dieta</span> : null}
            {recipe.video && <span>▶ video</span>}
            {cooked && (
              <span className="flex items-center gap-0.5 font-extrabold text-basil">
                <CheckIcon size={14} /> fatta
              </span>
            )}
          </span>
        </span>
        <ChevronIcon size={18} className="shrink-0 text-muted" />
      </Link>
    </li>
  );
}
