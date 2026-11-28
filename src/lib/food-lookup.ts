import type { Category } from "./pantry";

/** What we take from Open Food Facts for one barcode. */
export interface FoundProduct {
  barcode: string;
  name: string;
  brand: string | null;
  quantity: string | null;
  category: Category;
}

/** Open Food Facts category tags (en:...) mapped to our pantry categories, first match wins. */
const CATEGORY_RULES: [RegExp, Category][] = [
  [/eggs\b/, "uova"],
  [/fish|seafood|tuna|salmon/, "pesce"],
  [/meats?\b|poultr|chicken|ham|sausage|salami|beef|pork/, "carne"],
  [/dairies|dairy|milk|cheese|yogurt|butter|cream/, "latticini"],
  [/breads?\b|biscuits|bakery|crackers|pastr/, "pane"],
  [/sauces|condiments|dressings|spreads|mayonnaise|ketchup|pestos?\b/, "salse"],
  [/vegetables|salads|legumes/, "verdura"],
  [/fruits?\b/, "frutta"],
];

export function categoryFromTags(tags: unknown): Category {
  if (!Array.isArray(tags)) return "altro";
  const joined = tags.filter((t) => typeof t === "string").join(" ").toLowerCase();
  for (const [rule, category] of CATEGORY_RULES) {
    if (rule.test(joined)) return category;
  }
  return "altro";
}

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

/** Turns an Open Food Facts v2 product response into a FoundProduct, or null if not found. */
export function parseOffResponse(barcode: string, data: unknown): FoundProduct | null {
  if (typeof data !== "object" || data === null) return null;
  const { status, product } = data as { status?: unknown; product?: Record<string, unknown> };
  if (status !== 1 || !product) return null;
  const name = text(product.product_name_it) ?? text(product.product_name);
  if (!name) return null;
  const brand = text(product.brands)?.split(",")[0].trim() ?? null;
  return {
    barcode,
    name: name.slice(0, 80),
    brand,
    quantity: text(product.quantity)?.slice(0, 40) ?? null,
    category: categoryFromTags(product.categories_tags),
  };
}

export const isBarcode = (code: string) => /^\d{8,14}$/.test(code);

export async function lookupBarcode(barcode: string, signal?: AbortSignal): Promise<FoundProduct | null> {
  const fields = "product_name,product_name_it,brands,quantity,categories_tags";
  const res = await fetch(
    `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(barcode)}.json?fields=${fields}`,
    { signal },
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Open Food Facts non risponde (${res.status}).`);
  return parseOffResponse(barcode, await res.json());
}
