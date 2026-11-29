"use client";

import { useSyncExternalStore } from "react";
import {
  estimateExpiry,
  isCategory,
  isLocation,
  moveItem,
  todayIso,
  type Category,
  type Location,
  type PantryItem,
} from "./pantry";

/**
 * The pantry lives in this browser's localStorage, so the app works as a
 * static site on GitHub Pages with no server or account. Data stays on
 * this device until we add a backend for syncing.
 */
const STORAGE_KEY = "menga-cook:pantry:v1";
const EMPTY: PantryItem[] = [];

/** Keeps only well-formed items from whatever was stored. */
export function parseStored(raw: string | null): PantryItem[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;
    return data.filter(
      (i): i is PantryItem =>
        typeof i === "object" &&
        i !== null &&
        typeof i.id === "string" &&
        typeof i.name === "string" &&
        isCategory(i.category) &&
        isLocation(i.location) &&
        typeof i.expires_on === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(i.expires_on),
    );
  } catch {
    return EMPTY;
  }
}

let cache: { raw: string | null; items: PantryItem[] } | null = null;
const listeners = new Set<() => void>();

function read(): PantryItem[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage blocked (private mode): behave as empty.
  }
  if (!cache || cache.raw !== raw) cache = { raw, items: parseStored(raw) };
  return cache.items;
}

function write(items: PantryItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    throw new Error("Il browser non permette di salvare dati (navigazione privata?).");
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Pantry items, or null before the browser has loaded them. */
export function usePantry(): PantryItem[] | null {
  return useSyncExternalStore<PantryItem[] | null>(subscribe, read, () => null);
}

export interface NewItem {
  name: string;
  category: Category;
  location: Location;
  quantity: string | null;
  expires_on: string | null;
}

export function addPantryItem(input: NewItem) {
  const today = todayIso();
  const item: PantryItem = {
    id: crypto.randomUUID(),
    name: input.name,
    category: input.category,
    location: input.location,
    quantity: input.quantity,
    expires_on: input.expires_on ?? estimateExpiry(input.category, input.location, today),
    expiry_estimated: !input.expires_on,
    created_at: new Date().toISOString(),
  };
  write([...read(), item]);
}

export function removePantryItem(id: string) {
  write(read().filter((i) => i.id !== id));
}

export function movePantryItem(id: string, to: Location) {
  const today = todayIso();
  write(read().map((i) => (i.id === id ? moveItem(i, to, today) : i)));
}
