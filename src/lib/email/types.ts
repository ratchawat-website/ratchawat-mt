import type { PaymentSummary } from "./payment";

export interface BookingEmailData {
  id: string;
  type: "training" | "private" | "camp-stay" | "fighter";
  price_id: string;
  price_amount: number;
  start_date: string;
  end_date: string | null;
  time_slot: string | null;
  camp: "bo-phut" | "plai-laem" | "both" | null;
  num_participants: number;
  client_name: string;
  client_email: string;
  client_phone: string;
  client_nationality: string | null;
  notes: string | null;
  /** Present when the booking is a multi-session private cart (sorted). */
  sessions?: { date: string; time_slot: string }[];
  /** Subtotal / VAT / total. Absent = derived from price_amount (net) + 7% VAT. */
  payment?: PaymentSummary;
  /** ISO timestamp of the Terms & Conditions acceptance (checkout metadata). */
  terms_accepted_at?: string | null;
}
