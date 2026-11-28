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

import { looksLikeApiKey, parseSettings } from "./ai-key";
import { GEMINI_SCHEMA } from "./fridge-vision-gemini";

describe("AI settings", () => {
  it("reads saved settings and migrates the old Claude key", () => {
    expect(parseSettings(JSON.stringify({ provider: "gemini", key: "abc" }))).toEqual({ provider: "gemini", key: "abc" });
    expect(parseSettings(null, "sk-ant-old")).toEqual({ provider: "claude", key: "sk-ant-old" });
    expect(parseSettings("{rotto", null)).toBeNull();
    expect(parseSettings(JSON.stringify({ provider: "altro", key: "x" }))).toBeNull();
  });

  it("checks key shapes per provider", () => {
    expect(looksLikeApiKey("gemini", "AIzaSyD" + "a".repeat(32))).toBe(true);
    expect(looksLikeApiKey("gemini", "AQ.Ab8RN6lr2W7ougt93pel3l6u30K7mbO" + "x".repeat(20))).toBe(true);
    expect(looksLikeApiKey("gemini", "troppo corta")).toBe(false);
    expect(looksLikeApiKey("claude", "AIzaSyD" + "a".repeat(32))).toBe(false);
    expect(looksLikeApiKey("claude", "sk-ant-api03-" + "x".repeat(30))).toBe(true);
  });

  it("gives Gemini the app's categories too", () => {
    expect(GEMINI_SCHEMA.properties.items.items.properties.category.enum).toEqual([...CATEGORIES]);
  });
});

import { googleMessage } from "./fridge-vision-gemini";

describe("googleMessage", () => {
  it("pulls the readable message out of Google's JSON error", () => {
    const raw = 'got status: 429. {"error":{"code":429,"message":"Quota exceeded for metric x, limit: 0","status":"RESOURCE_EXHAUSTED"}}';
    expect(googleMessage(raw)).toBe("Quota exceeded for metric x, limit: 0");
  });
  it("shortens long text", () => {
    expect(googleMessage("x".repeat(400))).toHaveLength(158);
  });
});
