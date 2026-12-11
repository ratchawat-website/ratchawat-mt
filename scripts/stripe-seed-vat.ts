/**
 * Stripe VAT seed script
 *
 * Creates (once per Stripe mode) the fixed TaxRate used to add Thai VAT on
 * top of every online checkout: display_name "VAT", 7%, exclusive, TH, vat.
 *
 * Mode comes from the STRIPE_SECRET_KEY prefix (sk_test_ / sk_live_), like
 * stripe-seed-products.ts. The ID is written into
 * src/lib/stripe/vat-tax-rate.ts (VAT_TAX_RATE_ID_TEST or _LIVE).
 *
 * Idempotent: reuses an existing ACTIVE tax rate tagged with metadata
 * `ratchawat_vat: "th-7"` before creating a new one (TaxRates cannot be
 * deleted, only archived, so duplicates would pile up forever).
 *
 * Usage:
 *   npm run stripe:seed-vat
 */

import Stripe from "stripe";
import fs from "node:fs";
import path from "node:path";
import { config } from "dotenv";

config({ path: ".env.local" });

const VAT_METADATA_KEY = "ratchawat_vat";
const VAT_METADATA_VALUE = "th-7";
const VAT_PERCENTAGE = 7;

const secretKey = process.env.STRIPE_SECRET_KEY;
if (!secretKey) {
  console.error(
    "ERROR: STRIPE_SECRET_KEY is not set. Add it to .env.local before running.",
  );
  process.exit(1);
}
if (!/^(sk|rk)_(test|live)_/.test(secretKey)) {
  console.error("ERROR: STRIPE_SECRET_KEY must be a sk_ or rk_ (restricted) key.");
  process.exit(1);
}

// rk_live_ = restricted key (least privilege for a one-off LIVE seed).
const isLive = /^(sk|rk)_live_/.test(secretKey);
const mode = isLive ? "LIVE" : "TEST";
const constName = isLive ? "VAT_TAX_RATE_ID_LIVE" : "VAT_TAX_RATE_ID_TEST";
const stripe = new Stripe(secretKey);
const TARGET_FILE = path.resolve(process.cwd(), "src/lib/stripe/vat-tax-rate.ts");

async function findExisting(): Promise<Stripe.TaxRate | null> {
  for await (const rate of stripe.taxRates.list({ active: true, limit: 100 })) {
    if (rate.metadata?.[VAT_METADATA_KEY] === VAT_METADATA_VALUE) {
      // A tagged rate with other values would silently charge the wrong tax.
      if (rate.percentage !== VAT_PERCENTAGE || rate.inclusive) {
        throw new Error(
          `Tagged tax rate ${rate.id} is ${rate.percentage}% inclusive=${rate.inclusive}; archive it in the dashboard and re-run.`,
        );
      }
      return rate;
    }
  }
  return null;
}

async function main() {
  console.log(`Stripe mode detected: ${mode}`);

  let rate = await findExisting();
  if (rate) {
    console.log(`Reusing existing tax rate ${rate.id}`);
  } else {
    rate = await stripe.taxRates.create({
      display_name: "VAT",
      description: "Thailand VAT 7% (Ratchawat online checkout)",
      percentage: VAT_PERCENTAGE,
      inclusive: false,
      country: "TH",
      tax_type: "vat",
      metadata: { [VAT_METADATA_KEY]: VAT_METADATA_VALUE },
    });
    console.log(`Created tax rate ${rate.id}`);
  }

  const source = fs.readFileSync(TARGET_FILE, "utf8");
  const pattern = new RegExp(`(export const ${constName}: string = )"[^"]*";`);
  if (!pattern.test(source)) {
    throw new Error(`${constName} declaration not found in ${TARGET_FILE}`);
  }
  fs.writeFileSync(TARGET_FILE, source.replace(pattern, `$1"${rate.id}";`));
  console.log(`Wrote ${constName} = "${rate.id}" to src/lib/stripe/vat-tax-rate.ts`);
}

main().catch((err: unknown) => {
  console.error("VAT seed failed:", err);
  process.exit(1);
});
