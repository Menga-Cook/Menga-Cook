import { describe, expect, it } from "vitest";
import { categoryFromTags, isBarcode, parseOffResponse } from "./food-lookup";

describe("categoryFromTags", () => {
  it("maps Open Food Facts tags to pantry categories", () => {
    expect(categoryFromTags(["en:dairies", "en:cheeses", "en:mozzarella"])).toBe("latticini");
    expect(categoryFromTags(["en:plant-based-foods", "en:vegetables"])).toBe("verdura");
    expect(categoryFromTags(["en:seafood", "en:tunas"])).toBe("pesce");
    expect(categoryFromTags(["en:farming-products", "en:eggs"])).toBe("uova");
    expect(categoryFromTags(["en:snacks"])).toBe("altro");
    expect(categoryFromTags(undefined)).toBe("altro");
  });
});

describe("parseOffResponse", () => {
  it("prefers the Italian name and the first brand", () => {
    const found = parseOffResponse("8000500310427", {
      status: 1,
      product: {
        product_name: "Mozzarella",
        product_name_it: "Mozzarella di latte",
        brands: "Granarolo, Altro",
        quantity: "125 g",
        categories_tags: ["en:dairies"],
      },
    });
    expect(found).toEqual({
      barcode: "8000500310427",
      name: "Mozzarella di latte",
      brand: "Granarolo",
      quantity: "125 g",
      category: "latticini",
    });
  });

  it("returns null when the product is unknown or has no name", () => {
    expect(parseOffResponse("1", { status: 0 })).toBeNull();
    expect(parseOffResponse("1", { status: 1, product: { brands: "X" } })).toBeNull();
    expect(parseOffResponse("1", null)).toBeNull();
  });
});

describe("isBarcode", () => {
  it("accepts EAN-8 to GTIN-14", () => {
    expect(isBarcode("80005003")).toBe(true);
    expect(isBarcode("8000500310427")).toBe(true);
    expect(isBarcode("123")).toBe(false);
    expect(isBarcode("abc12345")).toBe(false);
  });
});
