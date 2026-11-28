import { describe, expect, it } from "vitest";
import { parseStored } from "./pantry-store";

describe("parseStored", () => {
  it("returns empty for missing or broken data", () => {
    expect(parseStored(null)).toEqual([]);
    expect(parseStored("not json")).toEqual([]);
    expect(parseStored('{"a":1}')).toEqual([]);
  });

  it("keeps valid items and drops malformed ones", () => {
    const good = {
      id: "1",
      name: "Latte",
      category: "latticini",
      location: "frigo",
      quantity: null,
      expires_on: "2026-12-01",
      expiry_estimated: false,
      created_at: "",
    };
    const bad = { ...good, id: "2", category: "sconosciuta" };
    expect(parseStored(JSON.stringify([good, bad])).map((i) => i.id)).toEqual(["1"]);
  });
});
