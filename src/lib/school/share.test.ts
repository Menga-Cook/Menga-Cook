import { describe, expect, it } from "vitest";
import { allRecipes } from "./catalog";
import { recipeShareText, recipeShareVideo, withPageLink } from "./share";

describe("recipe sharing", () => {
  it("includes ingredients, steps, the video and the page link", () => {
    const ref = allRecipes().find((r) => r.recipe.video)!;
    const text = withPageLink(recipeShareText(ref.recipe, ref.lesson), "https://example.org/ricetta/");
    expect(text).toContain(ref.recipe.title);
    expect(text).toContain(`https://www.youtube.com/watch?v=${ref.recipe.video!.youtubeId}`);
    expect(text).toContain(ref.recipe.ingredients[0].name);
    expect(text).toContain(`1. ${ref.recipe.steps[0].text}`);
    expect(text).toContain("https://example.org/ricetta/");
  });

  it("falls back to the lesson video, then to a YouTube search", () => {
    const { recipe, lesson } = allRecipes()[0];
    const bare = { ...recipe, video: undefined };
    const withLesson = { ...lesson, video: { youtubeId: "abc", title: "Tecnica" } };
    expect(recipeShareVideo(bare, withLesson).url).toBe("https://www.youtube.com/watch?v=abc");
    expect(recipeShareVideo(bare, { ...lesson, video: undefined }).url).toContain("youtube.com/results?search_query=");
  });
});
