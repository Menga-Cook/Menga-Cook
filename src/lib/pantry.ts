export const LOCATIONS = ["frigo", "freezer", "dispensa"] as const;
export type Location = (typeof LOCATIONS)[number];

export const LOCATION_LABELS: Record<Location, string> = {
  frigo: "Frigo",
  freezer: "Freezer",
  dispensa: "Dispensa",
};

export const CATEGORIES = [
  "latticini",
  "carne",
  "pesce",
  "verdura",
  "frutta",
  "uova",
  "pane",
  "salse",
  "altro",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  latticini: "Latticini",
  carne: "Carne",
  pesce: "Pesce",
  verdura: "Verdura",
  frutta: "Frutta",
  uova: "Uova",
  pane: "Pane e prodotti da forno",
  salse: "Salse e condimenti",
  altro: "Altro",
};

/**
 * Typical shelf life in days, used to estimate an expiry date when the
 * label can't be read. Freezer items keep much longer.
 */
const SHELF_LIFE_DAYS: Record<Category, number> = {
  latticini: 5,
  carne: 3,
  pesce: 2,
  verdura: 5,
  frutta: 6,
  uova: 21,
  pane: 3,
  salse: 30,
  altro: 7,
};
const FREEZER_DAYS = 90;
const PANTRY_DAYS = 180;

export interface PantryItem {
  id: string;
  name: string;
  category: Category;
  location: Location;
  quantity: string | null;
  expires_on: string; // YYYY-MM-DD
  expiry_estimated: boolean;
  created_at: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Today's date as YYYY-MM-DD in the given time zone. */
export function todayIso(timeZone = "Europe/Rome", now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone }).format(now);
}

function isoToUtc(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function addDays(iso: string, days: number): string {
  return new Date(isoToUtc(iso) + days * DAY_MS).toISOString().slice(0, 10);
}

/** Whole days from `today` to `expiresOn`; negative when already expired. */
export function daysUntil(expiresOn: string, today: string): number {
  return Math.round((isoToUtc(expiresOn) - isoToUtc(today)) / DAY_MS);
}

export function estimateExpiry(category: Category, location: Location, today: string): string {
  if (location === "freezer") return addDays(today, FREEZER_DAYS);
  if (location === "dispensa" && category === "altro") return addDays(today, PANTRY_DAYS);
  return addDays(today, SHELF_LIFE_DAYS[category]);
}

export type Urgency = "scaduto" | "subito" | "settimana" | "ok";

/** "subito" = within 2 days, "settimana" = within 7 days. */
export function urgencyOf(expiresOn: string, today: string): Urgency {
  const days = daysUntil(expiresOn, today);
  if (days < 0) return "scaduto";
  if (days <= 2) return "subito";
  if (days <= 7) return "settimana";
  return "ok";
}

export function expiryLabel(expiresOn: string, today: string): string {
  const days = daysUntil(expiresOn, today);
  if (days < -1) return `Scaduto da ${-days} giorni`;
  if (days === -1) return "Scaduto ieri";
  if (days === 0) return "Scade oggi";
  if (days === 1) return "Domani";
  if (days <= 7) return `${days} giorni`;
  const [y, m, d] = expiresOn.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function groupByUrgency(items: PantryItem[], today: string) {
  const groups: Record<Urgency, PantryItem[]> = {
    scaduto: [],
    subito: [],
    settimana: [],
    ok: [],
  };
  for (const item of [...items].sort((a, b) => a.expires_on.localeCompare(b.expires_on))) {
    groups[urgencyOf(item.expires_on, today)].push(item);
  }
  return groups;
}

export function isLocation(value: unknown): value is Location {
  return typeof value === "string" && (LOCATIONS as readonly string[]).includes(value);
}

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}

/**
 * Moves an item to another place. A date read from the label stays as it
 * is. An estimated date is re-estimated: freezing gives the freezer's long
 * shelf life from today, while any other move never makes the food last
 * longer than it already would (thawed food gets the fridge's few days).
 */
export function moveItem(item: PantryItem, to: Location, today: string): PantryItem {
  if (item.location === to) return item;
  if (!item.expiry_estimated) return { ...item, location: to };
  const estimate = estimateExpiry(item.category, to, today);
  const expires_on = to === "freezer" || estimate < item.expires_on ? estimate : item.expires_on;
  return { ...item, location: to, expires_on };
}
