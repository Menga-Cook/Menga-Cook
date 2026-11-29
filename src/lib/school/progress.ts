"use client";

import { useSyncExternalStore } from "react";

/** Recipes the user marked as cooked, kept in this browser like the pantry. */
const STORAGE_KEY = "menga-cook:school:cooked:v1";
const EMPTY: string[] = [];

export function parseCooked(raw: string | null): string[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    return Array.isArray(data) ? data.filter((s): s is string => typeof s === "string") : EMPTY;
  } catch {
    return EMPTY;
  }
}

let cache: { raw: string | null; slugs: string[] } | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage blocked: nothing saved.
  }
  if (!cache || cache.raw !== raw) cache = { raw, slugs: parseCooked(raw) };
  return cache.slugs;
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

/** Slugs of cooked recipes, or null before the browser has loaded them. */
export function useCooked(): string[] | null {
  return useSyncExternalStore<string[] | null>(subscribe, read, () => null);
}

export function setCooked(slug: string, cooked: boolean) {
  const current = read().filter((s) => s !== slug);
  const next = cooked ? [...current, slug] : current;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    return;
  }
  listeners.forEach((l) => l());
}
