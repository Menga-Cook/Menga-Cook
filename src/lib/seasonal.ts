import { normalize } from "./ingredient-ideas";
import type { Recipe } from "./school/types";

/**
 * Fresh fruit and vegetables in season in Italy, month by month (1 = January).
 * The months follow the common Italian calendars (CREA, Coldiretti) for
 * produce grown in the open field. Imported fruit (banana, mango, avocado),
 * herbs, dried, canned and preserved products are not in the list, so they
 * never count as out of season.
 */
export type ProduceKind = "frutta" | "verdura";
export type Produce = { name: string; kind: ProduceKind; months: number[]; words: string[] };

const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const range = (from: number, to: number): number[] =>
  from <= to ? ALL.filter((m) => m >= from && m <= to) : ALL.filter((m) => m >= from || m <= to);

export const PRODUCE: Produce[] = [
  // Verdura
  { name: "Asparagi", kind: "verdura", months: range(3, 6), words: ["asparagi", "asparago"] },
  { name: "Bietole", kind: "verdura", months: ALL, words: ["bietole", "bietola", "biete"] },
  { name: "Broccoli", kind: "verdura", months: range(10, 4), words: ["broccoli", "broccolo", "cime di rapa"] },
  { name: "Carciofi", kind: "verdura", months: range(11, 5), words: ["carciofi", "carciofo"] },
  { name: "Carote", kind: "verdura", months: ALL, words: ["carote", "carota"] },
  { name: "Cavolfiore", kind: "verdura", months: range(10, 4), words: ["cavolfiore", "cavolfiori"] },
  { name: "Cavolo nero", kind: "verdura", months: range(10, 3), words: ["cavolo nero"] },
  { name: "Cavolo verza", kind: "verdura", months: range(10, 3), words: ["verza", "cavolo verza", "cavolo cappuccio", "cavolini di bruxelles"] },
  { name: "Cetrioli", kind: "verdura", months: range(5, 9), words: ["cetriolo", "cetrioli"] },
  { name: "Cicoria e radicchio", kind: "verdura", months: range(10, 3), words: ["cicoria", "radicchio", "puntarelle", "scarola", "indivia"] },
  { name: "Cipolle e porri", kind: "verdura", months: ALL, words: ["cipolla", "cipolle", "cipollotti", "scalogno", "porri", "porro"] },
  { name: "Fagiolini", kind: "verdura", months: range(6, 9), words: ["fagiolini"] },
  { name: "Fave e piselli", kind: "verdura", months: range(4, 6), words: ["fave fresche", "piselli freschi"] },
  { name: "Finocchi", kind: "verdura", months: range(10, 4), words: ["finocchi", "finocchio"] },
  { name: "Funghi", kind: "verdura", months: range(9, 11), words: ["funghi champignon", "funghi freschi", "porcini freschi", "funghi"] },
  { name: "Insalata e rucola", kind: "verdura", months: range(3, 11), words: ["lattuga", "insalata verde", "rucola", "songino", "valeriana"] },
  { name: "Melanzane", kind: "verdura", months: range(6, 9), words: ["melanzana", "melanzane"] },
  { name: "Patate", kind: "verdura", months: ALL, words: ["patate", "patata"] },
  { name: "Peperoni", kind: "verdura", months: range(6, 9), words: ["peperone", "peperoni"] },
  { name: "Pomodori", kind: "verdura", months: range(6, 9), words: ["pomodori", "pomodoro", "pomodorini", "pomodoro maturo"] },
  { name: "Sedano", kind: "verdura", months: ALL, words: ["sedano"] },
  { name: "Spinaci", kind: "verdura", months: range(10, 5), words: ["spinaci"] },
  { name: "Zucca", kind: "verdura", months: range(9, 1), words: ["zucca"] },
  { name: "Zucchine", kind: "verdura", months: range(5, 9), words: ["zucchine", "zucchina", "zucchini"] },
  // Frutta
  { name: "Albicocche", kind: "frutta", months: range(6, 7), words: ["albicocche", "albicocca"] },
  { name: "Anguria e melone", kind: "frutta", months: range(6, 8), words: ["anguria", "melone", "cocomero"] },
  { name: "Arance", kind: "frutta", months: range(11, 4), words: ["arance", "arancia", "succo d'arancia"] },
  { name: "Cachi", kind: "frutta", months: range(10, 12), words: ["cachi", "caco", "kaki"] },
  { name: "Castagne", kind: "frutta", months: range(10, 12), words: ["castagne", "castagna"] },
  { name: "Ciliegie", kind: "frutta", months: range(5, 7), words: ["ciliegie", "ciliegia"] },
  { name: "Fichi", kind: "frutta", months: range(8, 9), words: ["fichi", "fico"] },
  { name: "Fragole", kind: "frutta", months: range(4, 6), words: ["fragole", "fragola"] },
  { name: "Frutti di bosco", kind: "frutta", months: range(6, 9), words: ["frutti di bosco", "mirtilli", "lamponi", "more"] },
  { name: "Kiwi", kind: "frutta", months: range(11, 4), words: ["kiwi"] },
  { name: "Limoni", kind: "frutta", months: ALL, words: ["limone", "limoni"] },
  { name: "Mandarini e clementine", kind: "frutta", months: range(11, 2), words: ["mandarini", "mandarino", "clementine", "clementina"] },
  { name: "Melagrana", kind: "frutta", months: range(10, 12), words: ["melagrana", "melograno", "chicchi di melagrana"] },
  { name: "Mele", kind: "frutta", months: range(8, 4), words: ["mela", "mele"] },
  { name: "Pere", kind: "frutta", months: range(8, 3), words: ["pera", "pere"] },
  { name: "Pesche", kind: "frutta", months: range(6, 9), words: ["pesche", "pesca", "nettarine"] },
  { name: "Prugne", kind: "frutta", months: range(7, 9), words: ["prugne", "susine"] },
  { name: "Uva", kind: "frutta", months: range(8, 10), words: ["uva"] },
];

export const MONTHS = [
  "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
  "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre",
];

/** Current month (1–12) in Italian time. */
export function currentMonth(now = new Date()): number {
  return Number(new Intl.DateTimeFormat("en-US", { month: "numeric", timeZone: "Europe/Rome" }).format(now));
}

/** Words that mean the product is preserved, dried or cooked: season doesn't matter. */
const PRESERVED = /\b(pelati|passata|concentrato|secchi|secco|essiccat\w*|sott olio|in scatola|sciroppo|succo di limone|scorza)\b/;

function clean(s: string): string {
  return ` ${normalize(s).replace(/[^a-z0-9]+/g, " ").trim()} `;
}

/** The produce an ingredient name is made of, if it is fresh fruit or vegetables. */
export function produceOf(ingredient: string): Produce | undefined {
  const n = clean(ingredient);
  if (PRESERVED.test(n)) return undefined;
  // Longest word first, so "cavolo nero" wins over a shorter match.
  let best: { p: Produce; len: number } | undefined;
  for (const p of PRODUCE) {
    for (const w of p.words) {
      if (n.includes(clean(w)) && (!best || w.length > best.len)) best = { p, len: w.length };
    }
  }
  return best?.p;
}

export function inSeason(p: Produce, month: number): boolean {
  return p.months.includes(month);
}

/** Fresh produce in the recipe that is out of season in that month. */
export function outOfSeason(recipe: Recipe, month: number): Produce[] {
  const out = new Map<string, Produce>();
  for (const i of recipe.ingredients) {
    const p = produceOf(i.name);
    if (p && !inSeason(p, month)) out.set(p.name, p);
  }
  return [...out.values()];
}

/** Seasonal fruit and vegetables of the recipe for that month. */
export function seasonalProduce(recipe: Recipe, month: number): Produce[] {
  const found = new Map<string, Produce>();
  for (const i of recipe.ingredients) {
    const p = produceOf(i.name);
    if (p && inSeason(p, month) && p.months.length < 12) found.set(p.name, p);
  }
  return [...found.values()];
}

/** What is in season that month, fruit and vegetables apart. */
export function seasonList(month: number): { frutta: Produce[]; verdura: Produce[] } {
  const now = PRODUCE.filter((p) => inSeason(p, month));
  return { frutta: now.filter((p) => p.kind === "frutta"), verdura: now.filter((p) => p.kind === "verdura") };
}

/** "Zucchine, peperoni" from a produce list. */
export function produceNames(list: Produce[]): string {
  return list.map((p, i) => (i === 0 ? p.name : p.name.toLowerCase())).join(", ");
}
