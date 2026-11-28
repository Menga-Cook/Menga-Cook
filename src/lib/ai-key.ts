"use client";

import { useMemo, useSyncExternalStore } from "react";

// The AI key lives only in this browser (localStorage).
// The app has no server, so the photo goes straight from the phone to the AI provider.
export type AiProvider = "gemini" | "claude";

export interface AiSettings {
  provider: AiProvider;
  key: string;
}

export const PROVIDERS: Record<AiProvider, { label: string; keyUrl: string; keyHint: string; note: string }> = {
  gemini: {
    label: "Google Gemini (gratis)",
    keyUrl: "https://aistudio.google.com/apikey",
    keyHint: "AIza…",
    note: "Gratis con un limite di foto al giorno. Con la versione gratuita Google può usare le foto per migliorare i suoi modelli.",
  },
  claude: {
    label: "Anthropic Claude (a pagamento)",
    keyUrl: "https://console.anthropic.com/settings/keys",
    keyHint: "sk-ant-…",
    note: "Serve credito sull'account Anthropic: ogni foto costa pochi centesimi.",
  },
};

const KEY = "menga-cook:ai:v1";
const LEGACY_CLAUDE_KEY = "menga-cook:anthropic-key:v1";
const EVENT = "menga-cook:ai-key-change";

export function looksLikeApiKey(provider: AiProvider, value: string): boolean {
  const v = value.trim();
  return provider === "claude" ? /^sk-ant-[A-Za-z0-9_-]{20,}$/.test(v) : /^[A-Za-z0-9._~+/=-]{30,}$/.test(v);
}

export function parseSettings(raw: string | null, legacyClaudeKey: string | null = null): AiSettings | null {
  if (raw) {
    try {
      const data = JSON.parse(raw) as Partial<AiSettings>;
      if ((data.provider === "gemini" || data.provider === "claude") && typeof data.key === "string" && data.key) {
        return { provider: data.provider, key: data.key };
      }
    } catch {
      // fall through
    }
  }
  return legacyClaudeKey ? { provider: "claude", key: legacyClaudeKey } : null;
}

function readRaw(): string {
  // A single string snapshot keeps useSyncExternalStore stable between renders.
  try {
    return JSON.stringify([localStorage.getItem(KEY), localStorage.getItem(LEGACY_CLAUDE_KEY)]);
  } catch {
    return "[null,null]";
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

/** undefined while rendering on the server, then the settings or null. */
export function useAiSettings(): AiSettings | null | undefined {
  const raw = useSyncExternalStore(subscribe, readRaw, () => undefined);
  return useMemo(() => {
    if (raw === undefined) return undefined;
    const [current, legacy] = JSON.parse(raw) as [string | null, string | null];
    return parseSettings(current, legacy);
  }, [raw]);
}

export function saveAiSettings(settings: AiSettings) {
  localStorage.setItem(KEY, JSON.stringify({ provider: settings.provider, key: settings.key.trim() }));
  localStorage.removeItem(LEGACY_CLAUDE_KEY);
  window.dispatchEvent(new Event(EVENT));
}

export function clearAiSettings() {
  localStorage.removeItem(KEY);
  localStorage.removeItem(LEGACY_CLAUDE_KEY);
  window.dispatchEvent(new Event(EVENT));
}
