import { describe, it, expect } from "vitest";
import { getPaidAmount } from "./paid-amount";

describe("getPaidAmount", () => {
  it("reads total and VAT from the session (satang to THB)", () => {
    expect(
      getPaidAmount(
        { amount_total: 121980, total_details: { amount_tax: 7980 } },
        1140,
      ),
    ).toEqual({ total: 1219.8, vat: 79.8 });
  });

  it("reports 0 VAT for sessions created before VAT", () => {
    expect(
      getPaidAmount({ amount_total: 40000, total_details: { amount_tax: 0 } }, 400),
    ).toEqual({ total: 400, vat: 0 });
  });

  it("falls back to the DB amount when Stripe has no total", () => {
    expect(getPaidAmount({ amount_total: null }, 9000)).toEqual({
      total: 9000,
      vat: 0,
    });
  });
});
