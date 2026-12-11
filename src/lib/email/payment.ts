import { computeVat } from "@/lib/booking/vat";

/** Amounts shown in customer emails, all in THB. */
export interface PaymentSummary {
  /** Net amount (excl. VAT). */
  subtotal: number;
  /** VAT amount. 0 when the payment carried no VAT. */
  vat: number;
  /** Total actually charged. */
  total: number;
}

/** Subset of Stripe.Checkout.Session that carries the charged amounts. */
export interface StripeAmounts {
  amount_subtotal?: number | null;
  amount_total?: number | null;
  total_details?: { amount_tax?: number | null } | null;
}

/** Catalog net amount + 7% VAT, same math as the checkout quote. */
export function paymentFromNet(netThb: number): PaymentSummary {
  const v = computeVat(netThb);
  return { subtotal: v.net, vat: v.vat, total: v.gross };
}

/**
 * Prefer what Stripe really charged (satang). Falls back to the computed
 * quote when the session has no usable amounts, or when they do not add up
 * (e.g. a discount), so the email never shows inconsistent lines.
 */
export function paymentFromStripeSession(
  session: StripeAmounts | null | undefined,
  fallbackNetThb: number,
): PaymentSummary {
  const subtotal = session?.amount_subtotal;
  const total = session?.amount_total;
  const tax = session?.total_details?.amount_tax;
  if (
    typeof subtotal === "number" &&
    typeof total === "number" &&
    typeof tax === "number" &&
    subtotal + tax === total
  ) {
    return {
      subtotal: subtotal / 100,
      vat: tax / 100,
      total: total / 100,
    };
  }
  return paymentFromNet(fallbackNetThb);
}

/** "11 December 2026" in Bangkok time, or null when the ISO string is invalid. */
export function formatTermsDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Bangkok",
  }).format(d);
}
