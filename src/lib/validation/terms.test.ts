import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { BookingRequestSchema } from "./booking";
import { StayCheckoutSchema } from "./stay-booking";
import { DtvApplicationSchema } from "./dtv-application";
import { TERMS_REQUIRED_MESSAGE } from "./terms";

// Every online payment schema must refuse a request whose T&C box was not
// ticked: that flag is the evidence used to win Stripe disputes.

const booking = {
  price_id: "drop-in-adult",
  type: "training" as const,
  camp: "bo-phut" as const,
  start_date: "2026-12-20",
  num_participants: 1,
  client_name: "Smoke Test",
  client_email: "smoke-test@example.com",
  client_phone: "+66123456789",
};

const stay = {
  unit: "room" as const,
  plan: "normal" as const,
  check_in: "2026-12-20",
  check_out: "2026-12-27",
  client_name: "Smoke Test",
  client_email: "smoke-test@example.com",
  client_phone: "+66123456789",
};

const dtv = {
  first_name: "Smoke",
  last_name: "Test",
  nationality: "French",
  phone: "+66123456789",
  email: "smoke-test@example.com",
  date_of_birth: "1990-01-01",
  passport_number: "AB123456",
  passport_expiry: "2030-01-01",
  currently_in_thailand: false,
  training_start_date: "2027-01-10",
  arrival_date: "2027-01-05",
  price_id: "dtv-6m-2x" as const,
  committed: true as const,
};

const cases = [
  { name: "BookingRequestSchema", schema: BookingRequestSchema, base: booking },
  { name: "StayCheckoutSchema", schema: StayCheckoutSchema, base: stay },
  { name: "DtvApplicationSchema", schema: DtvApplicationSchema, base: dtv },
];

describe.each(cases)("$name terms_accepted", ({ schema, base }) => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T05:00:00Z"));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("accepts terms_accepted: true", () => {
    expect(schema.safeParse({ ...base, terms_accepted: true }).success).toBe(true);
  });

  it.each([
    ["missing", undefined],
    ["false", false],
    ["the string 'true'", "true"],
    ["1", 1],
  ])("rejects terms_accepted %s", (_label, value) => {
    const input = value === undefined ? base : { ...base, terms_accepted: value };
    const parsed = schema.safeParse(input);
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const issue = parsed.error.issues.find((i) => i.path[0] === "terms_accepted");
      expect(issue?.message).toBe(TERMS_REQUIRED_MESSAGE);
    }
  });
});
