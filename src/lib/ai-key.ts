"use client";

import { useSyncExternalStore } from "react";

// The Anthropic API key lives only in this browser (localStorage).
// The app has no server, so the photo goes straight from the phone to Anthropic.
const KEY = "menga-cook:anthropic-key:v1";
const EVENT = "menga-cook:ai-key-change";

export function looksLikeApiKey(value: string): boolean {
  return /^sk-ant-[A-Za-z0-9_-]{20,}$/.test(value.trim());
}

function read(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** undefined while rendering on the server, then the key or null. */
export function useApiKey(): string | null | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

export function saveApiKey(value: string) {
  localStorage.setItem(KEY, value.trim());
  window.dispatchEvent(new Event(EVENT));
}

export function clearApiKey() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}
