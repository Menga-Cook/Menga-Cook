import { describe, expect, it } from "vitest";
import {
  alternatives,
  bmr,
  computeTargets,
  dietRecipes,
  formatShoppingQty,
  generatePlan,
  planDay,
  shoppingList,
  SLOTS,
  weeksForPace,
  type DietProfile,
} from "./diet";
import { dailyMenu } from "./daily-menu";
import { parseDiet } from "./diet-store";
import { getRecipe } from "./school/catalog";

const base: DietProfile = { sex: "M", age: 40, heightCm: 178, weightKg: 90, targetKg: 82, weeks: 13, activity: "leggera" };

describe("calorie targets", () => {
  it("uses Mifflin-St Jeor", () => {
    expect(bmr({ sex: "M", age: 40, heightCm: 178, weightKg: 90 })).toBeCloseTo(1817.5);
    expect(bmr({ sex: "F", age: 30, heightCm: 165, weightKg: 70 })).toBeCloseTo(1420.25);
  });

  it("computes a deficit for a reasonable goal without warnings", () => {
    const t = computeTargets(base);
    expect(t.maintenance).toBe(2500);
    expect(t.dailyKcal).toBe(1820);
    expect(t.realPerWeek).toBeCloseTo(-0.62, 1);
    expect(t.warnings).toEqual([]);
  });

  it("warns about fast weight loss and never goes below the minimum", () => {
    const t = computeTargets({ ...base, sex: "F", weightKg: 80, targetKg: 65, weeks: 6, heightCm: 165 });
    expect(t.dailyKcal).toBe(1200);
    expect(t.warnings.map((w) => w.text).join(" ")).toMatch(/troppo veloce/);
    expect(t.warnings.map((w) => w.text).join(" ")).toMatch(/soglia minima/);
    expect(t.safeWeeks).toBe(20);
    expect(t.realWeeks).toBeGreaterThan(6);
  });

  it("caps weight gain and flags an underweight target", () => {
    const gain = computeTargets({ ...base, weightKg: 60, targetKg: 70, weeks: 4 });
    expect(gain.realPerWeek).toBeCloseTo(0.5, 1);
    const thin = computeTargets({ ...base, sex: "F", heightCm: 170, weightKg: 58, targetKg: 50, weeks: 20 });
    expect(thin.warnings.some((w) => /normopeso/.test(w.text))).toBe(true);
  });
});

describe("paces", () => {
  it("turns a pace into weeks, the balanced one being the safe default", () => {
    expect(weeksForPace(90, 82, "tranquilla")).toBe(16);
    expect(weeksForPace(90, 82, "equilibrata")).toBe(11);
    expect(weeksForPace(90, 82, "ferrea")).toBe(8);
    expect(weeksForPace(60, 65, "equilibrata")).toBe(15);
    expect(weeksForPace(70, 70, "ferrea")).toBe(1);
    expect(computeTargets({ ...base, weeks: weeksForPace(90, 82, "equilibrata") }).warnings).toEqual([]);
  });
});

describe("weekly plan", () => {
  it("has enough light recipes for every meal", () => {
    for (const meal of ["colazione", "spuntino", "pranzo", "cena"] as const) {
      expect(dietRecipes(meal).length, meal).toBeGreaterThanOrEqual(3);
    }
  });

  it("fills 7 days with existing recipes, lunch different from dinner", () => {
    const plan = generatePlan(42);
    expect(plan.days).toHaveLength(7);
    for (const day of plan.days) {
      for (const s of SLOTS) expect(getRecipe(day[s.id]), s.id).toBeDefined();
      expect(day.pranzo).not.toBe(day.cena);
      expect(day.spuntino).not.toBe(day.merenda);
    }
    expect(generatePlan(42)).toEqual(plan);
  });

  it("respects excluded dishes", () => {
    const plan = generatePlan(7, ["zuppa-di-lenticchie"]);
    expect(plan.days.flatMap((d) => Object.values(d))).not.toContain("zuppa-di-lenticchie");
    expect(alternatives("pranzo", "farro-con-verdure-e-feta", ["zuppa-di-lenticchie"]).map((r) => r.slug)).not.toContain("zuppa-di-lenticchie");
  });

  it("sizes portions close to the daily calories", () => {
    const plan = generatePlan(3);
    for (const [i, day] of plan.days.entries()) {
      const total = planDay(day, 1800, i).reduce((n, s) => n + s.kcal, 0);
      expect(total, `day ${i}`).toBeGreaterThan(1450);
      expect(total, `day ${i}`).toBeLessThan(2150);
    }
  });

  it("adds a side dish next to a second course", () => {
    const day = { colazione: "porridge-di-avena-e-banana", spuntino: "frullato-banana-yogurt-e-cacao", pranzo: "farro-con-verdure-e-feta", merenda: "hummus-di-ceci-con-verdure-crude", cena: "frittata-di-albumi-e-spinaci" };
    const cena = planDay(day, 1800, 0).find((s) => s.slot.id === "cena")!;
    expect(cena.dishes).toHaveLength(2);
    expect(cena.dishes[1].recipe.dish).toBe("contorno");
  });
});

describe("shopping list", () => {
  it("sums ingredients across the week and marks pantry items", () => {
    const plan = generatePlan(1);
    const list = shoppingList(plan, 1800, ["Zucchine"]);
    expect(list.length).toBeGreaterThan(10);
    expect(list.some((i) => /^sale/i.test(i.name))).toBe(false);
    const keys = list.map((i) => i.key);
    expect(new Set(keys).size).toBe(keys.length);
    const zucchine = list.find((i) => i.name === "Zucchine");
    if (zucchine) expect(zucchine.inPantry).toBe(true);
    for (const i of list) if (i.qty !== undefined) expect(i.qty).toBeGreaterThan(0);
  });

  it("formats quantities", () => {
    expect(formatShoppingQty({ key: "a", name: "Riso", qty: 1250, unit: "g", usedIn: [], inPantry: false })).toBe("1,3 kg");
    expect(formatShoppingQty({ key: "b", name: "Olio", qty: 6.5, unit: "cucchiaio", usedIn: [], inPantry: false })).toBe("6½ cucchiai");
    expect(formatShoppingQty({ key: "c", name: "Zucchine", qty: 3, usedIn: [], inPantry: false })).toBe("3");
  });
});

describe("stored diet", () => {
  it("rejects broken data and regenerates a missing plan", () => {
    expect(parseDiet(null)).toBeNull();
    expect(parseDiet("{")).toBeNull();
    expect(parseDiet(JSON.stringify({ profile: { ...base, sex: "X" } }))).toBeNull();
    const s = parseDiet(JSON.stringify({ profile: base, plan: { days: [] } }));
    expect(s?.plan.days).toHaveLength(7);
  });
});

describe("daily menu", () => {
  it("proposes a first, a second and a side, stable for the day", () => {
    const menu = dailyMenu("2026-12-12");
    expect(menu.map((c) => c.label)).toEqual(["Primo", "Secondo", "Contorno"]);
    expect(dailyMenu("2026-12-12")).toEqual(menu);
  });

  it("prefers recipes that use what is in the fridge", () => {
    const menu = dailyMenu("2026-12-12", [{ name: "Salmone", expiringSoon: true }]);
    expect(menu[1].recipe.title.toLowerCase()).toContain("salmone");
  });
});

describe("all recipes and free meals", () => {
  it("uses every recipe with suitable calories, not only the light ones", () => {
    const pranzo = dietRecipes("pranzo").map((r) => r.slug);
    expect(pranzo).toContain("risotto-alla-parmigiana");
    expect(pranzo).toContain("pasta-al-salmone");
    expect(pranzo).not.toContain("cotoletta-alla-milanese");
    expect(pranzo).not.toContain("tagliatelle-al-ragu");
    expect(pranzo).not.toContain("ragu-alla-bolognese");
    expect(dietRecipes("cena").map((r) => r.slug)).toContain("pollo-arrosto");
  });

  it("puts tagliatelle al ragù on Sunday lunch as a free meal", () => {
    const plan = generatePlan(9, [], {}, 2);
    expect(plan.days[6].pranzo).toBe("tagliatelle-al-ragu");
    expect(plan.days[6].liberi).toEqual(["pranzo"]);
    expect(plan.days[5].liberi).toEqual(["cena"]);
    const sunday = planDay(plan.days[6], 1500, 6).find((s) => s.slot.id === "pranzo")!;
    expect(sunday.free).toBe(true);
    expect(sunday.dishes[0].portions).toBe(1);
    expect(generatePlan(9, [], {}, 0).days.some((d) => d.liberi?.length)).toBe(false);
  });

  it("buys the ragù's ingredients, not 'ragù'", () => {
    const list = shoppingList(generatePlan(9, [], {}, 1), 1800);
    expect(list.some((i) => /ragù/i.test(i.name))).toBe(false);
    expect(list.some((i) => /manzo/i.test(i.name))).toBe(true);
  });
});
