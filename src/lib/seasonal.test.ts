import { describe, expect, it } from "vitest";
import type { AllergenId } from "./allergens";
import { recipeAllowed } from "./allergens";
import { alternatives, generatePlan, planDay, SLOTS } from "./diet";
import { parseDiet, setClock } from "./diet-store";
import { getRecipe } from "./school/catalog";
import { currentMonth, outOfSeason, produceOf, seasonList } from "./seasonal";

const recipe = (slug: string) => getRecipe(slug)!.recipe;

describe("seasonal produce", () => {
  it("recognises fresh produce and ignores preserved products", () => {
    expect(produceOf("Zucchine")?.name).toBe("Zucchine");
    expect(produceOf("Pomodorini")?.name).toBe("Pomodori");
    expect(produceOf("Cavolo nero")?.name).toBe("Cavolo nero");
    expect(produceOf("Passata di pomodoro")).toBeUndefined();
    expect(produceOf("Pomodori pelati")).toBeUndefined();
    expect(produceOf("Funghi porcini secchi")).toBeUndefined();
    expect(produceOf("Banana")).toBeUndefined();
  });

  it("knows what is in season", () => {
    const dic = seasonList(12);
    expect(dic.frutta.map((p) => p.name)).toContain("Arance");
    expect(dic.verdura.map((p) => p.name)).toContain("Cavolfiore");
    expect(dic.verdura.map((p) => p.name)).not.toContain("Zucchine");
    expect(seasonList(7).verdura.map((p) => p.name)).toContain("Zucchine");
    expect(outOfSeason(recipe("salmone-al-cartoccio-con-zucchine"), 12).map((p) => p.name)).toEqual(["Zucchine"]);
    expect(outOfSeason(recipe("salmone-al-cartoccio-con-zucchine"), 7)).toEqual([]);
  });

  it("uses the Italian month", () => {
    expect(currentMonth(new Date("2026-12-31T23:30:00Z"))).toBe(1);
  });
});

describe("seasonal diet plan", () => {
  it.each([1, 4, 7, 10, 12])("proposes only seasonal produce in month %i", (month) => {
    const plan = generatePlan(11, [], {}, 1, month);
    expect(plan.month).toBe(month);
    plan.days.forEach((day, d) => {
      for (const s of planDay(day, 1800, d, {}, month)) {
        if (s.free) continue;
        for (const dish of s.dishes) expect(outOfSeason(dish.recipe, month), `${dish.recipe.slug} ${month}`).toEqual([]);
      }
    });
  });

  it("keeps allergies excluded and still fills every meal", () => {
    const filter = { allergies: ["glutine", "lattosio"] as AllergenId[] };
    const plan = generatePlan(3, [], filter, 1, 12);
    plan.days.forEach((day, d) => {
      for (const s of planDay(day, 1800, d, filter, 12)) {
        expect(s.dishes.length, s.slot.id).toBeGreaterThan(0);
        for (const dish of s.dishes) expect(recipeAllowed(dish.recipe, filter)).toBe(true);
      }
    });
  });

  it("lists seasonal alternatives first", () => {
    for (const s of SLOTS) {
      const alts = alternatives(s.id, "", [], {}, 12);
      const firstOff = alts.findIndex((r) => outOfSeason(r, 12).length > 0);
      if (firstOff >= 0) expect(alts.slice(firstOff).every((r) => outOfSeason(r, 12).length > 0)).toBe(true);
    }
  });

  it("makes a new plan when the month changes", () => {
    const profile = { sex: "M", age: 40, heightCm: 178, weightKg: 85, targetKg: 78, weeks: 10, activity: "leggera" };
    const july = generatePlan(1, ["pasta-e-ceci"], {}, 1, 7);
    const raw = JSON.stringify({ profile, plan: july, checked: ["x"], savedOn: "2026-07-01" });
    setClock(() => Date.parse("2026-07-15T10:00:00Z"));
    expect(parseDiet(raw)!.plan.days).toEqual(july.days);
    expect(parseDiet(raw)!.checked).toEqual(["x"]);
    setClock(() => Date.parse("2026-12-13T10:00:00Z"));
    const dec = parseDiet(raw)!;
    expect(dec.plan.month).toBe(12);
    expect(dec.plan.excluded).toEqual(["pasta-e-ceci"]);
    expect(dec.checked).toEqual([]);
    expect(parseDiet(raw)!.plan).toEqual(dec.plan);
    setClock(() => Date.now());
  });
});
