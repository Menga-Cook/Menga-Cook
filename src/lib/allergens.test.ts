import { describe, expect, it } from "vitest";
import { ingredientHas, parseAvoid, recipeAllergens, recipeAllowed, type AllergenId } from "./allergens";
import { alternatives, dietRecipes, generatePlan, planDay, SLOTS } from "./diet";
import { getRecipe } from "./school/catalog";

describe("allergens", () => {
  it("finds allergens in ingredient names", () => {
    expect(ingredientHas("glutine", "Fiocchi d'avena")).toBe(true);
    expect(ingredientHas("glutine", "Pasta integrale")).toBe(true);
    expect(ingredientHas("glutine", "Farina di ceci")).toBe(false);
    expect(ingredientHas("lattosio", "Latte parzialmente scremato")).toBe(true);
    expect(ingredientHas("lattosio", "Latte di cocco light")).toBe(false);
    expect(ingredientHas("lattosio", "Parmigiano Reggiano")).toBe(true);
    expect(ingredientHas("uova", "Albumi")).toBe(true);
    expect(ingredientHas("frutta-guscio", "Noci")).toBe(true);
    expect(ingredientHas("frutta-guscio", "Noce moscata")).toBe(false);
    expect(ingredientHas("arachidi", "Burro di arachidi")).toBe(true);
    expect(ingredientHas("lattosio", "Burro di arachidi")).toBe(false);
    expect(ingredientHas("pesce", "Filetto di salmone")).toBe(true);
    expect(ingredientHas("carne", "Petto di pollo")).toBe(true);
    expect(ingredientHas("sedano", "Soffritto (cipolla, carota, sedano)")).toBe(true);
  });

  it("lists a recipe's allergens", () => {
    expect(recipeAllergens(getRecipe("pasta-integrale-zucchine-e-tonno")!.recipe)).toEqual(["glutine", "pesce"]);
    expect(recipeAllergens(getRecipe("chia-pudding-e-frutti-di-bosco")!.recipe)).toEqual([]);
  });

  it("also excludes foods typed by the user", () => {
    const r = getRecipe("straccetti-di-tacchino-con-verdure")!.recipe;
    expect(recipeAllowed(r, { avoid: ["peperoni"] })).toBe(false);
    expect(recipeAllowed(r, { avoid: ["funghi"] })).toBe(true);
    expect(parseAvoid("funghi, peperoni e cipolla;  ,x")).toEqual(["funghi", "peperoni", "cipolla"]);
  });
});

describe("diet with exclusions", () => {
  const cases: AllergenId[][] = [["glutine"], ["lattosio"], ["uova"], ["pesce"], ["carne"], ["glutine", "lattosio"], ["carne", "pesce"]];

  it.each(cases)("still has several dishes for every meal without %s", (...allergies) => {
    for (const meal of ["colazione", "spuntino", "pranzo", "cena"] as const) {
      expect(dietRecipes(meal, [], { allergies }).length, `${meal} ${allergies}`).toBeGreaterThanOrEqual(3);
    }
  });

  it("never proposes an excluded food, not even as a side dish", () => {
    const filter = { allergies: ["lattosio", "glutine"] as AllergenId[], avoid: ["zucchine"] };
    const plan = generatePlan(5, [], filter);
    plan.days.forEach((day, i) => {
      for (const s of planDay(day, 1800, i, filter)) {
        expect(s.dishes.length, s.slot.id).toBeGreaterThan(0);
        for (const d of s.dishes) expect(recipeAllowed(d.recipe, filter), d.recipe.slug).toBe(true);
      }
    });
    for (const s of SLOTS) for (const r of alternatives(s.id, "", [], filter)) expect(recipeAllowed(r, filter)).toBe(true);
  });

  it("has many alternatives for each meal", () => {
    expect(dietRecipes("colazione").length).toBeGreaterThanOrEqual(9);
    expect(dietRecipes("spuntino").length).toBeGreaterThanOrEqual(7);
    expect(dietRecipes("pranzo").length).toBeGreaterThanOrEqual(20);
    expect(dietRecipes("cena").length).toBeGreaterThanOrEqual(20);
  });
});
