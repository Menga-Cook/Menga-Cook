import { describe, expect, it } from "vitest";
import { DETECTION_SCHEMA, parseDetection } from "./fridge-vision";
import { CATEGORIES } from "./pantry";

describe("parseDetection", () => {
  it("keeps valid items and normalises bad fields", () => {
    const items = parseDetection(
      JSON.stringify({
        items: [
          { name: " Mozzarella ", category: "latticini", location: "frigo", quantity: "2", days_left: 3 },
          { name: "Mistero", category: "boh", location: "garage", quantity: "", days_left: -4 },
          { name: "", category: "verdura", location: "frigo", quantity: null, days_left: null },
          "rumore",
        ],
      }),
    );
    expect(items).toEqual([
      { name: "Mozzarella", category: "latticini", location: "frigo", quantity: "2", days_left: 3 },
      { name: "Mistero", category: "altro", location: "frigo", quantity: null, days_left: null },
    ]);
  });

  it("returns an empty list when items is missing", () => {
    expect(parseDetection("{}")).toEqual([]);
  });

  it("throws on non-JSON", () => {
    expect(() => parseDetection("non json")).toThrow();
  });

  it("offers the model exactly the app's categories", () => {
    expect(DETECTION_SCHEMA.properties.items.items.properties.category.enum).toEqual([...CATEGORIES]);
  });
});
