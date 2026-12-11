/**
 * Amount actually charged, read from the Stripe Checkout Session rather than
 * from the DB: `price_amount` is NET (excl. VAT) by design, while the
 * customer paid net + 7% VAT. Falls back to the DB amount (no VAT line) when
 * Stripe did not return totals.
 */

export interface PaidAmount {
  /** Total charged in THB (incl. VAT). */
  total: number;
  /** VAT charged in THB; 0 for sessions created before VAT existed. */
  vat: number;
}

interface SessionTotals {
  amount_total: number | null;
  total_details?: { amount_tax: number } | null;
}

export function getPaidAmount(
  session: SessionTotals,
  fallbackNetThb: number,
): PaidAmount {
  if (session.amount_total === null) {
    return { total: fallbackNetThb, vat: 0 };
  }
  return {
    total: session.amount_total / 100,
    vat: (session.total_details?.amount_tax ?? 0) / 100,
  };
}
