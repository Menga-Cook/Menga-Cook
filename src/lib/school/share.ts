import { formatMinutes, formatQty } from "./catalog";
import type { Lesson, Recipe } from "./types";

export function youtubeWatchUrl(youtubeId: string): string {
  return `https://www.youtube.com/watch?v=${youtubeId}`;
}

export function youtubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

/** The video to send with a recipe: its own, else the lesson's, else a YouTube search. */
export function recipeShareVideo(recipe: Recipe, lesson?: Lesson): { label: string; url: string } {
  if (recipe.video) return { label: `Video: «${recipe.video.title}»`, url: youtubeWatchUrl(recipe.video.youtubeId) };
  if (lesson?.video)
    return { label: `Video della tecnica: «${lesson.video.title}»`, url: youtubeWatchUrl(lesson.video.youtubeId) };
  return { label: "Cerca un video su YouTube", url: youtubeSearchUrl(`${recipe.title} ricetta`) };
}

/**
 * The whole recipe as plain text for WhatsApp, Telegram, mail…: ingredients,
 * steps and the video link. The page link is added in the browser (see withPageLink).
 */
export function recipeShareText(recipe: Recipe, lesson: Lesson | undefined): string {
  const video = recipeShareVideo(recipe, lesson);
  const time = formatMinutes(recipe.prepMinutes + recipe.cookMinutes);
  const people = `${recipe.servings} ${recipe.servings === 1 ? "persona" : "persone"}`;
  const ingredients = recipe.ingredients.map((i) => {
    const qty = i.qty !== undefined ? `${formatQty(i.qty)}${i.unit ? ` ${i.unit}` : ""}` : "q.b.";
    return `- ${i.name}: ${qty}${i.note ? ` (${i.note})` : ""}`;
  });
  const steps = recipe.steps.map((s, n) => `${n + 1}. ${s.text}`);

  return [
    `🍳 ${recipe.title}`,
    recipe.intro,
    `⏱ ${time} · ${recipe.difficulty} · ${people}`,
    "",
    `▶️ ${video.label}`,
    video.url,
    "",
    `Ingredienti (${people}):`,
    ...ingredients,
    "",
    "Procedimento:",
    ...steps,
  ].join("\n");
}

export function withPageLink(text: string, pageUrl: string): string {
  return `${text}\n\nApri la ricetta su Menga Cook: ${pageUrl}`;
}
