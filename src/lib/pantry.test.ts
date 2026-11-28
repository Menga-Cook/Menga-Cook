import { describe, expect, it } from "vitest";
import {
  addDays,
  daysUntil,
  estimateExpiry,
  expiryLabel,
  groupByUrgency,
  todayIso,
  urgencyOf,
  type PantryItem,
} from "./pantry";

const today = "2026-11-28";

describe("date helpers", () => {
  it("adds days across month and year ends", () => {
    expect(addDays("2026-11-28", 3)).toBe("2026-12-01");
    expect(addDays("2026-12-30", 5)).toBe("2027-01-04");
  });

  it("counts days until expiry, negative when expired", () => {
    expect(daysUntil("2026-11-30", today)).toBe(2);
    expect(daysUntil("2026-11-27", today)).toBe(-1);
  });

  it("uses the Rome calendar day, not UTC", () => {
    // 23:30 UTC on the 28th is already the 29th in Rome.
    expect(todayIso("Europe/Rome", new Date("2026-11-28T23:30:00Z"))).toBe("2026-11-29");
  });
});

describe("estimateExpiry", () => {
  it("estimates by category in the fridge", () => {
    expect(estimateExpiry("pesce", "frigo", today)).toBe("2026-11-30");
    expect(estimateExpiry("uova", "frigo", today)).toBe("2026-12-19");
  });

  it("gives freezer items 90 days", () => {
    expect(estimateExpiry("carne", "freezer", today)).toBe(addDays(today, 90));
  });
});

describe("urgency", () => {
  it("classifies by days left", () => {
    expect(urgencyOf("2026-11-27", today)).toBe("scaduto");
    expect(urgencyOf("2026-11-28", today)).toBe("subito");
    expect(urgencyOf("2026-11-30", today)).toBe("subito");
    expect(urgencyOf("2026-12-05", today)).toBe("settimana");
    expect(urgencyOf("2026-12-06", today)).toBe("ok");
  });

  it("labels in Italian", () => {
    expect(expiryLabel("2026-11-28", today)).toBe("Scade oggi");
    expect(expiryLabel("2026-11-29", today)).toBe("Domani");
    expect(expiryLabel("2026-12-02", today)).toBe("4 giorni");
    expect(expiryLabel("2026-11-25", today)).toBe("Scaduto da 3 giorni");
  });

  it("groups and sorts items by expiry", () => {
    const item = (id: string, expires_on: string): PantryItem => ({
      id,
      name: id,
      category: "altro",
      location: "frigo",
      quantity: null,
      expires_on,
      expiry_estimated: false,
      created_at: "",
    });
    const groups = groupByUrgency(
      [item("b", "2026-11-30"), item("a", "2026-11-29"), item("c", "2026-12-20")],
      today,
    );
    expect(groups.subito.map((i) => i.id)).toEqual(["a", "b"]);
    expect(groups.ok.map((i) => i.id)).toEqual(["c"]);
  });
});
