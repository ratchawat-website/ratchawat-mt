import { describe, expect, it } from "vitest";
import {
  formatTermsDate,
  paymentFromNet,
  paymentFromStripeSession,
} from "./payment";

describe("paymentFromNet", () => {
  it("adds 7% VAT", () => {
    expect(paymentFromNet(400)).toEqual({ subtotal: 400, vat: 28, total: 428 });
  });
  it("keeps satang exact on stay extras", () => {
    expect(paymentFromNet(1140)).toEqual({
      subtotal: 1140,
      vat: 79.8,
      total: 1219.8,
    });
  });
});

describe("paymentFromStripeSession", () => {
  it("uses Stripe amounts (satang) when they add up", () => {
    expect(
      paymentFromStripeSession(
        {
          amount_subtotal: 114000,
          amount_total: 121980,
          total_details: { amount_tax: 7980 },
        },
        999,
      ),
    ).toEqual({ subtotal: 1140, vat: 79.8, total: 1219.8 });
  });
  it("falls back to the computed quote when Stripe data is missing", () => {
    expect(paymentFromStripeSession({}, 400)).toEqual(paymentFromNet(400));
    expect(paymentFromStripeSession(null, 400)).toEqual(paymentFromNet(400));
  });
  it("falls back when amounts do not add up (discount)", () => {
    expect(
      paymentFromStripeSession(
        {
          amount_subtotal: 40000,
          amount_total: 30000,
          total_details: { amount_tax: 2800 },
        },
        400,
      ),
    ).toEqual(paymentFromNet(400));
  });
  it("keeps a zero-tax session as zero VAT", () => {
    expect(
      paymentFromStripeSession(
        {
          amount_subtotal: 40000,
          amount_total: 40000,
          total_details: { amount_tax: 0 },
        },
        400,
      ),
    ).toEqual({ subtotal: 400, vat: 0, total: 400 });
  });
});

describe("formatTermsDate", () => {
  it("formats in Bangkok time regardless of machine TZ", () => {
    // 20:00 UTC on 10 Dec is already 11 Dec in Bangkok (UTC+7).
    expect(formatTermsDate("2026-12-10T20:00:00.000Z")).toBe("11 December 2026");
  });
  it("returns null for absent or invalid values", () => {
    expect(formatTermsDate(undefined)).toBeNull();
    expect(formatTermsDate("")).toBeNull();
    expect(formatTermsDate("nope")).toBeNull();
  });
});
