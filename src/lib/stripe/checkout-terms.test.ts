import { describe, it, expect } from "vitest";
import { buildTermsEvidence } from "./checkout-terms";
import { TERMS_URL, TERMS_VERSION } from "@/content/policies";

describe("buildTermsEvidence", () => {
  it("stamps the server time, version and canonical URL", () => {
    const now = new Date("2026-12-11T08:30:00.000Z");
    expect(buildTermsEvidence(now)).toEqual({
      terms_accepted: "true",
      terms_accepted_at: "2026-12-11T08:30:00.000Z",
      terms_version: TERMS_VERSION,
      terms_url: TERMS_URL,
    });
  });

  it("only produces string values (Stripe metadata limit)", () => {
    for (const v of Object.values(buildTermsEvidence())) {
      expect(typeof v).toBe("string");
      expect(v.length).toBeLessThanOrEqual(500);
    }
  });

  it("points at the production terms page", () => {
    expect(TERMS_URL).toBe("https://ratchawatmuaythai.com/terms");
    expect(TERMS_VERSION).toBe("2026-12-11");
  });
});
