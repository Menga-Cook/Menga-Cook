import { nameMatches, normalize } from "./ingredient-ideas";
import type { Recipe } from "./school/types";

/**
 * Allergies, intolerances and food choices the diet can exclude. Each one
 * lists the words that reveal it in an ingredient name. The list follows the
 * main allergens of EU Regulation 1169/2011 plus two common choices.
 */
export type AllergenId =
  | "glutine"
  | "lattosio"
  | "uova"
  | "frutta-guscio"
  | "arachidi"
  | "pesce"
  | "crostacei"
  | "soia"
  | "sesamo"
  | "sedano"
  | "carne";

export const ALLERGENS: { id: AllergenId; label: string; words: string[] }[] = [
  {
    id: "glutine",
    label: "Glutine",
    words: ["pasta", "pane", "farina", "farro", "orzo", "avena", "pangrattato", "couscous", "cous cous", "salsa di soia", "gnocchi", "tagliatelle", "spaghetti", "penne", "fusilli", "semola", "crostini", "fette biscottate", "grissini", "segale"],
  },
  {
    id: "lattosio",
    label: "Lattosio",
    words: ["latte", "yogurt", "ricotta", "parmigiano", "grana", "pecorino", "feta", "mozzarella", "burro", "panna", "besciamella", "formaggio", "crosta di parmigiano", "caprino", "stracchino", "mascarpone"],
  },
  { id: "uova", label: "Uova", words: ["uova", "uovo", "albumi", "tuorli", "tuorlo", "maionese"] },
  { id: "frutta-guscio", label: "Frutta a guscio", words: ["mandorle", "noci", "nocciole", "pistacchi", "anacardi", "pinoli", "latte di mandorla"] },
  { id: "arachidi", label: "Arachidi", words: ["arachidi", "burro di arachidi"] },
  {
    id: "pesce",
    label: "Pesce",
    words: ["pesce", "salmone", "merluzzo", "branzino", "tonno", "orata", "acciughe", "alici", "trota", "nasello", "sgombro", "pesce spada", "sarde", "sardine", "spigola", "sogliola", "rombo", "ricciola", "palamita", "baccalà", "stoccafisso", "cernia", "dentice"],
  },
  { id: "crostacei", label: "Crostacei e molluschi", words: ["gamberi", "gamberetti", "scampi", "cozze", "vongole", "calamari", "seppie", "polpo", "gamberoni", "mazzancolle", "astice", "canocchie", "totani", "moscardini", "capesante"] },
  { id: "soia", label: "Soia", words: ["soia", "tofu", "edamame"] },
  { id: "sesamo", label: "Sesamo", words: ["sesamo", "tahina"] },
  { id: "sedano", label: "Sedano", words: ["sedano"] },
  {
    id: "carne",
    label: "Niente carne (vegetariano)",
    words: ["pollo", "tacchino", "manzo", "maiale", "vitello", "bresaola", "prosciutto", "pancetta", "guanciale", "salsiccia", "carne", "fesa", "bocconcini di", "macinato", "agnello", "coniglio", "costine", "costolette", "bistecca", "hamburger"],
  },
];

export function isAllergen(id: unknown): id is AllergenId {
  return ALLERGENS.some((a) => a.id === id);
}

function words(s: string): string {
  return normalize(s).replace(/[^a-z0-9]+/g, " ").trim();
}

/** True when the phrase appears in the ingredient name as whole words. */
function hasPhrase(ingredient: string, phrase: string): boolean {
  return ` ${words(ingredient)} `.includes(` ${words(phrase)} `);
}

/** Ingredients that only look like an allergen word: never a match. */
const SAFE = ["latte di cocco", "bevanda di riso", "farina di ceci", "farina di riso", "gallette di riso", "burro di arachidi"];

function isSafeFor(id: AllergenId, ingredient: string): boolean {
  const n = words(ingredient);
  if (n.includes(`senza ${id}`)) return true;
  return SAFE.some((s) => n.includes(s) && !(id === "arachidi" && s === "burro di arachidi"));
}

export function ingredientHas(id: AllergenId, ingredient: string): boolean {
  const a = ALLERGENS.find((x) => x.id === id);
  if (!a || isSafeFor(id, ingredient)) return false;
  return a.words.some((w) => hasPhrase(ingredient, w));
}

/** The allergens a recipe contains, from its ingredients. */
export function recipeAllergens(recipe: Recipe): AllergenId[] {
  return ALLERGENS.filter((a) => recipe.ingredients.some((i) => ingredientHas(a.id, i.name))).map((a) => a.id);
}

export type FoodFilter = { allergies?: AllergenId[]; avoid?: string[] };

/** False when the recipe has one of the allergens or a food the user wrote they don't eat. */
export function recipeAllowed(recipe: Recipe, filter: FoodFilter = {}): boolean {
  const { allergies = [], avoid = [] } = filter;
  for (const i of recipe.ingredients) {
    if (allergies.some((id) => ingredientHas(id, i.name))) return false;
    if (avoid.some((food) => nameMatches(food, i.name))) return false;
  }
  return true;
}

/** "funghi, peperoni e cipolla" → ["funghi", "peperoni", "cipolla"]. */
export function parseAvoid(text: string): string[] {
  return [
    ...new Set(
      text
        .split(/[,;\n]|\se\s/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 2),
    ),
  ].slice(0, 30);
}
