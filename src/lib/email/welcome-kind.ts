import { getPriceById } from "@/content/pricing";

/**
 * Which client-written welcome email a paid booking receives.
 * `null` keeps the generic confirmation (fighter-only, DTV, bodyweight, unknown).
 */
export type WelcomeEmailKind = "group" | "private" | "accommodation";

/** price_id written on bookings by the stay checkout ("stay-room-normal"...). */
const STAY_PRICE_ID = /^stay-(room|bungalow)-(normal|fighter)$/;

/**
 * Derived from catalog data, never from id strings, so a new group pack added
 * to pricing.ts (category "group" | "kids" | "resident") is classified
 * automatically. Stay ids are the only pattern match: they are not catalog
 * items (the tiered stay checkout builds them from the rate cards).
 */
export function getWelcomeEmailKind(priceId: string): WelcomeEmailKind | null {
  if (STAY_PRICE_ID.test(priceId)) return "accommodation";

  const item = getPriceById(priceId);
  if (!item) return null;

  if (item.bookingType === "private") return "private";
  if (item.bookingType === "camp-stay" || item.category === "camp-stay") {
    return "accommodation";
  }
  if (
    item.bookingType === "training" &&
    (item.category === "group" ||
      item.category === "kids" ||
      item.category === "resident")
  ) {
    return "group";
  }
  return null;
}
