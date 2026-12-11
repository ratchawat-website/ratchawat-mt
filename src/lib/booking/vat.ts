/**
 * Thai VAT (7%) added on top of displayed prices at online checkout
 * (client request + Terms & Conditions §1, December 2026).
 *
 * Catalog prices (pricing.ts, stay-pricing.ts) and `bookings.price_amount`
 * stay NET (excl. VAT): VAT only exists on online Stripe payments. Stripe adds
 * it through a fixed TaxRate on each line item; this module mirrors that math
 * for every on-site display so the quote always equals the Stripe total.
 *
 * Math is done in satang (1/100 THB) integers: net prices are whole THB, so
 * VAT = 7 satang per THB, exact, with no float drift
 * (1140 * 0.07 = 79.80000000000001 in floating point).
 */

export const VAT_RATE_PERCENT = 7;

export interface VatBreakdown {
  /** Net amount in THB (excl. VAT). */
  net: number;
  /** VAT amount in THB (may have 2 decimals, e.g. 79.8). */
  vat: number;
  /** Total charged in THB (net + VAT). */
  gross: number;
  /** Same values in satang, for Stripe comparisons. */
  netSatang: number;
  vatSatang: number;
  grossSatang: number;
}

export function computeVat(netThb: number): VatBreakdown {
  if (!Number.isFinite(netThb) || netThb < 0) {
    throw new Error(`computeVat: invalid net amount ${netThb}`);
  }
  const netSatang = Math.round(netThb * 100);
  const vatSatang = Math.round((netSatang * VAT_RATE_PERCENT) / 100);
  const grossSatang = netSatang + vatSatang;
  return {
    net: netSatang / 100,
    vat: vatSatang / 100,
    gross: grossSatang / 100,
    netSatang,
    vatSatang,
    grossSatang,
  };
}

/** "1,140" for whole amounts, "79.80" when satang are present. */
export function formatThbAmount(amountThb: number): string {
  const hasSatang = Math.round(amountThb * 100) % 100 !== 0;
  return amountThb.toLocaleString("en-US", {
    minimumFractionDigits: hasSatang ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

/** One short note per price-list page: catalog prices are shown NET. */
export const VAT_PRICE_NOTE = "Prices exclude 7% VAT, added at checkout.";
