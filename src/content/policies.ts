/**
 * Client-provided policy texts. VERBATIM: do not rewrite, do not run through
 * humanizer, do not translate.
 *
 * Source: the client's Terms & Conditions (December 2026, version
 * TERMS_VERSION), rendered in full on /terms. The DTV constants come from the
 * July 2026 brief: the T&C says nothing about DTV, so they stay as they were.
 */

/**
 * Version of the T&C a customer accepts at checkout. Sent to Stripe as
 * `terms_version` metadata (dispute evidence): bump it, and LAST_UPDATED on
 * /terms, whenever the client changes the T&C text.
 */
export const TERMS_VERSION = "2026-12-11";

/** Canonical T&C URL sent to Stripe metadata (never the request origin). */
export const TERMS_URL = "https://ratchawatmuaythai.com/terms";

/** T&C §3, bullets 1 to 3 (private training sessions). */
export const PRIVATE_CANCELLATION_POLICY =
  "Any cancellation or rescheduling request for a private training session must be made at least 24 hours in advance. Requests made within this timeframe may be eligible for a refund or exchange. Cancellations or rescheduling requests made less than 24 hours before the scheduled session are non-refundable and non-exchangeable.";

/** T&C §2, bullet 4 (accommodation, incl. fighter + stay packages). */
export const ROOM_RESERVATION_POLICY =
  "All accommodation bookings are non-refundable and non-exchangeable. No refunds or date changes will be accepted in case of cancellation, early departure or no-show.";

export const DTV_POLICY_DELIVERY =
  "Documents are delivered within 24 hours of receiving your payment (on business days).";

export const DTV_POLICY_REFUSAL =
  "If your DTV visa application is refused, you may request a 50% refund within a maximum of 3 weeks after payment, provided you submit official proof of the visa refusal. The remaining 50% will be issued as a training voucher of the same value, valid for use at our gym.";

export const DTV_WHATSAPP_CUSTOM_PLAN =
  "Need a 9-month or 12-month training plan? Or a personalized program including private lessons or any other special request? Please contact us via WhatsApp.";

/** T&C §4, bullet 1 (group training classes). */
export const GROUP_CLASS_POLICY = "Group training classes are non-refundable.";

/**
 * T&C §5, bullet 1 (memberships and training packages). The name is kept for
 * existing imports; the July 2026 text ("non-refundable and non-exchangeable")
 * no longer matches the T&C.
 */
export const PURCHASE_NO_REFUND_POLICY =
  "Once a customer has attended their first training session, the purchased membership or training package becomes non-refundable.";

export const ELECTRICITY_BILLING_NOTE =
  "Electricity fees are billed separately and typically range from 500 THB to 3,000 THB per month, depending on usage.";
