import { describe, expect, it } from "vitest";
import { render } from "@react-email/render";
import type { BookingEmailData } from "./types";
import { BookingConfirmed } from "./templates/BookingConfirmed";
import { WelcomeGroup } from "./templates/WelcomeGroup";
import { paymentFromNet } from "./payment";

const base: BookingEmailData = {
  id: "b-1",
  type: "training",
  price_id: "drop-in-adult",
  price_amount: 400,
  start_date: "2026-12-14",
  end_date: null,
  time_slot: null,
  camp: "bo-phut",
  num_participants: 1,
  client_name: "Test",
  client_email: "t@example.com",
  client_phone: "000",
  client_nationality: null,
  notes: null,
};

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/[\u200b-\u200f\u034f\u00ad\ufeff]/g, "")
    .replace(/\s+/g, " ");

describe("customer email data", () => {
  it("shows subtotal, VAT 7% and total for a 400 THB drop-in", async () => {
    const t = text(
      await render(WelcomeGroup({ booking: base, packageName: "Drop-in" })),
    );
    expect(t).toContain("Subtotal: 400 THB");
    expect(t).toContain("VAT 7%: 28 THB");
    expect(t).toContain("Total paid: 428 THB");
  });

  it("shows 79.80 VAT on a 1,140 THB extra", async () => {
    const booking = { ...base, payment: paymentFromNet(1140) };
    const t = text(
      await render(BookingConfirmed({ booking, packageName: "Stay" })),
    );
    expect(t).toContain("VAT 7%: 79.80 THB");
    expect(t).toContain("Total paid: 1,219.80 THB");
  });

  it("adds the terms line only when the acceptance date is known", async () => {
    const withTerms = text(
      await render(
        BookingConfirmed({
          booking: { ...base, terms_accepted_at: "2026-12-11T03:00:00.000Z" },
          packageName: "x",
        }),
      ),
    );
    expect(withTerms).toContain(
      "You accepted our Terms & Conditions (https://ratchawatmuaythai.com/terms) when booking on 11 December 2026.",
    );
    const without = text(
      await render(BookingConfirmed({ booking: base, packageName: "x" })),
    );
    expect(without).not.toContain("You accepted our Terms");
  });
});
