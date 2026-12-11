import { describe, expect, it } from "vitest";
import { PRICES } from "@/content/pricing";
import { STAY_RATE_CARDS, stayPriceId } from "@/content/stay-pricing";
import { getWelcomeEmailKind, type WelcomeEmailKind } from "./welcome-kind";

describe("getWelcomeEmailKind", () => {
  it("classifies every non-archived catalog item from its data", () => {
    const expected: Record<string, WelcomeEmailKind | null> = {};
    for (const p of PRICES.filter((x) => !x.archived)) {
      if (p.bookingType === "private") expected[p.id] = "private";
      else if (p.bookingType === "camp-stay") expected[p.id] = "accommodation";
      else if (
        p.bookingType === "training" &&
        ["group", "kids", "resident"].includes(p.category)
      )
        expected[p.id] = "group";
      else expected[p.id] = null;
    }
    for (const [id, kind] of Object.entries(expected)) {
      expect(getWelcomeEmailKind(id), id).toBe(kind);
    }
  });

  it("pins the known catalog ids", () => {
    const group = [
      "drop-in-adult",
      "weekly-1x",
      "weekly-2x",
      "biweekly-1x",
      "biweekly-2x",
      "monthly-1x",
      "monthly-2x",
      "drop-in-kids",
      "monthly-kids",
      "resident-monthly",
    ];
    for (const id of group) expect(getWelcomeEmailKind(id), id).toBe("group");
    for (const id of [
      "private-adult-solo",
      "private-adult-10pack",
      "private-adult-group",
      "private-kids-solo",
      "private-kids-group",
    ])
      expect(getWelcomeEmailKind(id), id).toBe("private");
  });

  it("keeps the generic email for fighter-only, DTV, bodyweight and unknown ids", () => {
    for (const id of [
      "fighter-monthly",
      "dtv-6m-2x",
      "dtv-6m-4x",
      "dtv-6m-unlimited",
      "bodyweight-dropin",
      "bodyweight-monthly",
      "does-not-exist",
    ])
      expect(getWelcomeEmailKind(id), id).toBeNull();
  });

  it("sends every stay (including fighter + stay) to accommodation", () => {
    for (const card of STAY_RATE_CARDS) {
      const id = stayPriceId(card.unit, card.plan);
      expect(getWelcomeEmailKind(id), id).toBe("accommodation");
    }
  });

  it("still resolves archived historic stay items", () => {
    for (const id of [
      "camp-stay-1week",
      "camp-stay-bungalow-monthly",
      "fighter-stay-room-monthly",
      "fighter-stay-bungalow-monthly",
    ])
      expect(getWelcomeEmailKind(id), id).toBe("accommodation");
  });

  it("classifies a future group pack by category alone", () => {
    // Same shape the "5 group classes" pack will have; the lookup is data-driven.
    const group = PRICES.filter(
      (p) => !p.archived && p.bookingType === "training" && p.category === "group",
    );
    expect(group.length).toBeGreaterThan(0);
    for (const p of group) expect(getWelcomeEmailKind(p.id)).toBe("group");
  });
});
