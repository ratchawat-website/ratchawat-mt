import { z } from "zod";

export const TERMS_REQUIRED_MESSAGE =
  "You must accept the Terms & Conditions before paying.";

/**
 * Required on every online payment request. A literal `true` (not a boolean)
 * so a missing, false, or "true"-string value is rejected server-side: the
 * checkbox is the dispute evidence and the client is never trusted.
 */
export const TermsAcceptedSchema = z.literal(true, {
  message: TERMS_REQUIRED_MESSAGE,
});
