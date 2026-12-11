import { isStripeLiveMode } from "@/content/pricing";

/**
 * Stripe TaxRate for Thai VAT (7%, exclusive: added on top of the net
 * catalog price at checkout, T&C §1). IDs live in code like the price IDs in
 * pricing.ts. Written by `npm run stripe:seed-vat` (scripts/stripe-seed-vat.ts),
 * one per Stripe mode. A fixed TaxRate on each line item is the free path:
 * Stripe Tax / automatic_tax is a paid product that needs a registration.
 */
export const VAT_TAX_RATE_ID_TEST: string = "txr_1UlLvfRu1Uc6NzUvjJT5zUbv";
export const VAT_TAX_RATE_ID_LIVE: string = "txr_1UlMNqRu1Uc6NzUvhDp8Il7K";

/**
 * TaxRate ID for the current Stripe mode, or undefined when it was never
 * seeded. Callers must fail closed on undefined: never charge without VAT.
 */
export function getVatTaxRateId(): string | undefined {
  const id = isStripeLiveMode() ? VAT_TAX_RATE_ID_LIVE : VAT_TAX_RATE_ID_TEST;
  return id || undefined;
}
