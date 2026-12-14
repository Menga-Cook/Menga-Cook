import { describe, expect, it } from "vitest";
import { allRecipes, COURSES, formatMinutes, formatQty, getRecipe, recipesByTechnique, scaleQty, TECHNIQUES } from "./catalog";

describe("school catalog", () => {
  it("has unique course, lesson and recipe slugs", () => {
    const courseSlugs = COURSES.map((c) => c.slug);
    expect(new Set(courseSlugs).size).toBe(courseSlugs.length);
    for (const c of COURSES) {
      const lessonSlugs = c.lessons.map((l) => l.slug);
      expect(new Set(lessonSlugs).size).toBe(lessonSlugs.length);
    }
    const recipeSlugs = allRecipes().map((r) => r.recipe.slug);
    expect(new Set(recipeSlugs).size).toBe(recipeSlugs.length);
  });

  it("uses URL-safe slugs", () => {
    const slugs = [
      ...COURSES.map((c) => c.slug),
      ...COURSES.flatMap((c) => c.lessons.map((l) => l.slug)),
      ...allRecipes().map((r) => r.recipe.slug),
    ];
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("describes every recipe completely, so it works without a video", () => {
    for (const { recipe, lesson, course } of allRecipes()) {
      // Meat and fish guides group recipes by cut or kind, so their techniques vary.
      if (!course.guide) expect(recipe.technique, recipe.slug).toBe(lesson.technique);
      expect(recipe.equipment.length, `${recipe.slug} lists its tools`).toBeGreaterThan(0);
      expect(recipe.ingredients.length, recipe.slug).toBeGreaterThanOrEqual(2);
      expect(recipe.steps.length, recipe.slug).toBeGreaterThanOrEqual(4);
      expect(recipe.whatYouLearn.length, recipe.slug).toBeGreaterThan(0);
      expect(recipe.mistakes.length, recipe.slug).toBeGreaterThan(0);
      expect(recipe.servings, recipe.slug).toBeGreaterThan(0);
    }
  });

  it("has theory for every lesson and a known technique", () => {
    const ids = new Set(TECHNIQUES.map((t) => t.id));
    for (const c of COURSES) {
      for (const l of c.lessons) {
        expect(ids.has(l.technique), l.slug).toBe(true);
        expect(l.theory.length, l.slug).toBeGreaterThan(0);
        expect(l.keyPoints.length, l.slug).toBeGreaterThan(0);
        expect(l.recipes.length, l.slug).toBeGreaterThan(0);
      }
    }
  });

  it("only references YouTube ids for videos", () => {
    const videos = [
      ...COURSES.flatMap((c) => c.lessons.map((l) => l.video)),
      ...allRecipes().map((r) => r.recipe.video),
    ].filter((v) => v !== undefined);
    for (const v of videos) expect(v.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
  });

  it("has meat (cuts + barbecue) and fish guides apart from courses and collections", async () => {
    const { guides, collections, mainCourses } = await import("./catalog");
    expect(guides().map((c) => c.slug)).toEqual(["carne", "pesce"]);
    expect(collections().some((c) => c.guide)).toBe(false);
    expect(mainCourses().some((c) => c.guide)).toBe(false);
    const carne = guides()[0];
    expect(carne.lessons.filter((l) => l.section === "Barbecue").length).toBeGreaterThanOrEqual(2);
    for (const c of guides()) {
      for (const l of c.lessons) {
        expect(l.section, l.slug).toBeTruthy();
        expect(l.guide?.items.length ?? 0, l.slug).toBeGreaterThan(2);
      }
    }
  });

  it("finds recipes by slug and technique", () => {
    expect(getRecipe("cacio-e-pepe")?.lesson.technique).toBe("emulsioni");
    expect(recipesByTechnique("frittura").map((r) => r.recipe.slug)).toContain("cotoletta-alla-milanese");
  });
});

describe("quantities and times", () => {
  it("scales and rounds quantities", () => {
    expect(scaleQty(200, 2, 4)).toBe(400);
    expect(scaleQty(1, 4, 2)).toBe(0.5);
    expect(scaleQty(3, 4, 6)).toBe(4.5);
    expect(scaleQty(320, 4, 3)).toBe(240);
    expect(scaleQty(1.2, 6, 6)).toBe(1.2);
  });

  it("formats quantities and minutes in Italian", () => {
    expect(formatQty(0.5)).toBe("½");
    expect(formatQty(1.5)).toBe("1½");
    expect(formatQty(1.2)).toBe("1,2");
    expect(formatMinutes(45)).toBe("45 min");
    expect(formatMinutes(120)).toBe("2 h");
    expect(formatMinutes(95)).toBe("1 h 35 min");
  });
});

describe("courses and optional recipes", () => {
  it("has a base, an intermediate and an advanced course, plus collections apart", async () => {
    const { mainCourses, collections, coreRecipes, optionalRecipes, getLesson } = await import("./catalog");
    expect(mainCourses().map((c) => c.level)).toEqual(["base", "intermedio", "avanzato"]);
    expect(collections().map((c) => c.slug)).toContain("cucina-leggera");
    const salse = getLesson("fondamenti-di-cucina", "sughi-e-salse-di-base")!.lesson;
    expect(coreRecipes(salse).map((r) => r.slug)).not.toContain("pasta-al-salmone");
    expect(optionalRecipes(salse).map((r) => r.slug)).toContain("pasta-al-salmone");
    const forno = getLesson("fondamenti-di-cucina", "cuocere-al-forno")!.lesson;
    expect(optionalRecipes(forno).map((r) => r.slug)).toContain("merluzzo-gratinato-al-forno");
  });
});
