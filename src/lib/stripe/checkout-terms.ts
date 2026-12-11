import { TERMS_URL, TERMS_VERSION } from "@/content/policies";

/**
 * Proof that the customer ticked the T&C box, stored on the Checkout Session
 * AND on its PaymentIntent. Disputes are handled on the payment, so the PI
 * metadata is what the gym sees in the Stripe dispute screen; the session
 * copy is what the webhook reads (`terms_accepted_at` is consumed by the
 * welcome emails: keep the key names stable).
 */
export interface TermsEvidence {
  [key: string]: string;
  terms_accepted: "true";
  terms_accepted_at: string;
  terms_version: string;
  terms_url: string;
}

/** `now` is the server clock: the client never supplies the timestamp. */
export function buildTermsEvidence(now: Date = new Date()): TermsEvidence {
  return {
    terms_accepted: "true",
    terms_accepted_at: now.toISOString(),
    terms_version: TERMS_VERSION,
    terms_url: TERMS_URL,
  };
}
