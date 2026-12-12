import { describe, expect, it } from "vitest";
import { inPantry, keywords, nameMatches, QUICK_PICKS, suggestRecipes, suggestWithFallback } from "./ingredient-ideas";
import { parseIdeas } from "./recipe-ideas-ai";

describe("nameMatches", () => {
  it("matches singular and plural", () => {
    expect(nameMatches("Zucchina", "Zucchine")).toBe(true);
    expect(nameMatches("uova", "Uovo intero freschissimo")).toBe(true);
    expect(nameMatches("pomodoro", "Pomodorini")).toBe(true);
  });
  it("needs every word", () => {
    expect(nameMatches("Prosciutto cotto", "Prosciutto crudo")).toBe(false);
  });
  it("does not confuse pepe and peperoncino", () => {
    expect(nameMatches("pepe", "Peperoncino fresco")).toBe(false);
  });
  it("ignores the unsure mark and stopwords", () => {
    expect(keywords("Petto di pollo ?")).toEqual(["pett", "poll"]);
  });
});

describe("suggestRecipes", () => {
  it("finds the salmon pasta", () => {
    const titles = suggestRecipes("salmone").map((s) => s.ref.recipe.title);
    expect(titles).toContain("Pasta al salmone");
  });
  it("puts recipes you can cook with fewer purchases first", () => {
    const out = suggestRecipes("uova");
    for (let i = 1; i < out.length; i++) {
      if (out[i].star === out[i - 1].star) expect(out[i].missing.length).toBeGreaterThanOrEqual(out[i - 1].missing.length);
    }
  });
  it("never lists salt, pepper or oil as missing", () => {
    const missing = suggestRecipes("zucchine").flatMap((s) => s.missing.map((m) => m.toLowerCase()));
    expect(missing.some((m) => /^(sale|pepe |pepe$|olio)/.test(m))).toBe(false);
  });
  it("uses the pantry", () => {
    const [first] = suggestRecipes("salmone");
    const withPantry = suggestRecipes("salmone", first.missing).find((s) => s.ref.recipe.slug === first.ref.recipe.slug);
    expect(withPantry?.missing).toEqual([]);
  });
  it("lists the chosen ingredient as missing when you'd buy it", () => {
    const bought = suggestRecipes("salmone", [], { haveIt: false });
    expect(bought.length).toBe(suggestRecipes("salmone").length);
    for (const s of bought) expect(s.have.some((h) => /salmone/i.test(h))).toBe(false);
    expect(bought.some((s) => s.missing.some((m) => /salmone/i.test(m)))).toBe(true);
  });
  it("still counts the pantry when you'd buy the ingredient", () => {
    const [first] = suggestRecipes("salmone", [], { haveIt: false });
    const others = first.missing.filter((m) => !/salmone/i.test(m));
    const again = suggestRecipes("salmone", others, { haveIt: false }).find((s) => s.ref.recipe.slug === first.ref.recipe.slug);
    expect(again?.missing.every((m) => /salmone/i.test(m))).toBe(true);
  });
  it("every quick pick has at least one recipe", () => {
    for (const pick of QUICK_PICKS) expect(suggestRecipes(pick).length, pick).toBeGreaterThan(0);
  });
  it("returns nothing for an empty query", () => {
    expect(suggestRecipes("  ")).toEqual([]);
  });
});

describe("parseIdeas", () => {
  it("keeps well-formed ideas", () => {
    const ideas = parseIdeas(
      JSON.stringify({ ideas: [{ title: "Frittata", intro: "x", minutes: 15, ingredients: ["4 uova", ""], steps: ["Sbatti"] }, { title: "" }] }),
    );
    expect(ideas).toEqual([{ title: "Frittata", intro: "x", minutes: 15, ingredients: ["4 uova"], steps: ["Sbatti"] }]);
  });
});

describe("inPantry", () => {
  it("matches singular and plural, with or without extra words", () => {
    expect(inPantry("Zucchine", ["Zucchina", "Latte"])).toBe(true);
    expect(inPantry("pollo", ["Petto di pollo"])).toBe(true);
    expect(inPantry("Salmone", ["Latte"])).toBe(false);
  });
});

describe("suggestWithFallback", () => {
  it("falls back to the word that finds recipes", () => {
    const { used, suggestions } = suggestWithFallback("Cosce di pollo");
    expect(used).toBe("pollo");
    expect(suggestions.length).toBeGreaterThan(0);
  });
  it("keeps the full name when it works", () => {
    expect(suggestWithFallback("Salmone affumicato").used).toBe("Salmone affumicato");
  });
});
