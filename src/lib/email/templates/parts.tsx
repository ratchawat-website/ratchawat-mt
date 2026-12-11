import type { CSSProperties, ReactNode } from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { BookingEmailData } from "../types";
import { formatThbAmount } from "@/lib/booking/vat";
import {
  formatTermsDate,
  paymentFromNet,
  type PaymentSummary,
} from "../payment";

export const CAMP_LABEL: Record<string, string> = {
  "bo-phut": "Bo Phut",
  "plai-laem": "Plai Laem",
  both: "Plai Laem stay, both camps for training",
};

const SITE_URL = "https://ratchawatmuaythai.com";

export const mutedStyle: CSSProperties = { fontSize: 12, color: "#999" };

/** Dark Ratchawat shell shared by every customer email. */
export function EmailShell({
  preview,
  children,
}: {
  preview: string;
  children: ReactNode;
}) {
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body
        style={{
          fontFamily: "Inter, Arial, sans-serif",
          backgroundColor: "#0a0a0a",
          color: "#f5f5f5",
        }}
      >
        <Container style={{ padding: 24, maxWidth: 560 }}>{children}</Container>
      </Body>
    </Html>
  );
}

/**
 * Subtotal / VAT / Total paid. When the payment carried no VAT (older Stripe
 * session), only the total is shown so the email never claims a VAT line that
 * was not charged.
 */
export function PaymentRows({
  payment,
  subtotalLabel = "Subtotal",
}: {
  payment: PaymentSummary;
  subtotalLabel?: string;
}) {
  return (
    <>
      {payment.vat > 0 && (
        <>
          <Text>
            <strong>{subtotalLabel}:</strong> {formatThbAmount(payment.subtotal)}{" "}
            THB
          </Text>
          <Text>
            <strong>VAT 7%:</strong> {formatThbAmount(payment.vat)} THB
          </Text>
        </>
      )}
      <Text>
        <strong>Total paid:</strong> {formatThbAmount(payment.total)} THB
      </Text>
    </>
  );
}

export function resolvePayment(booking: BookingEmailData): PaymentSummary {
  return booking.payment ?? paymentFromNet(booking.price_amount);
}

/** Dispute evidence line. Omitted when the acceptance date is unknown. */
export function TermsLine({ acceptedAt }: { acceptedAt?: string | null }) {
  const date = formatTermsDate(acceptedAt);
  if (!date) return null;
  return (
    <Text style={mutedStyle}>
      You accepted our Terms &amp; Conditions (
      <Link href={`${SITE_URL}/terms`} style={{ color: "#999" }}>
        {SITE_URL}/terms
      </Link>
      ) when booking on {date}.
    </Text>
  );
}

/** Booking facts shared by the generic and the welcome emails. */
export function BookingSummary({
  booking,
  packageName,
}: {
  booking: BookingEmailData;
  packageName: string;
}) {
  return (
    <Section>
      <Text>
        <strong>Package:</strong> {packageName}
      </Text>
      {booking.sessions && booking.sessions.length > 1 ? (
        <>
          <Text>
            <strong>Your sessions:</strong>
          </Text>
          {booking.sessions.map((s) => (
            <Text key={`${s.date}-${s.time_slot}`} style={{ marginLeft: 12 }}>
              {s.date} at {s.time_slot}
            </Text>
          ))}
        </>
      ) : (
        <>
          <Text>
            <strong>Start date:</strong> {booking.start_date}
          </Text>
          {booking.time_slot && (
            <Text>
              <strong>Time:</strong> {booking.time_slot}
            </Text>
          )}
        </>
      )}
      {booking.end_date && (
        <Text>
          <strong>End date:</strong> {booking.end_date}
        </Text>
      )}
      {booking.camp && (
        <Text>
          <strong>Location:</strong> {CAMP_LABEL[booking.camp]}
        </Text>
      )}
      {booking.num_participants > 1 && (
        <Text>
          <strong>Participants:</strong> {booking.num_participants}
        </Text>
      )}
      <PaymentRows payment={resolvePayment(booking)} />
    </Section>
  );
}

export function BookingFooter({ booking }: { booking: BookingEmailData }) {
  return (
    <>
      <Hr />
      <Text style={mutedStyle}>Booking ID: {booking.id}</Text>
      <TermsLine acceptedAt={booking.terms_accepted_at} />
    </>
  );
}

/* Building blocks for the client-written welcome texts (verbatim copy). */

export function WelcomeTitle({ children }: { children: ReactNode }) {
  return <Heading style={{ color: "#ff6600" }}>{children}</Heading>;
}

export function WelcomeHeading({ children }: { children: ReactNode }) {
  return (
    <Heading as="h3" style={{ marginBottom: 4 }}>
      {children}
    </Heading>
  );
}

export function WelcomeList({ items }: { items: ReactNode[] }) {
  return (
    <ul style={{ margin: "0 0 16px", paddingLeft: 24 }}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: 16, lineHeight: "24px" }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export const linkStyle: CSSProperties = { color: "#ff6600" };

export function SiteLink() {
  return (
    <Link href={SITE_URL} style={linkStyle}>
      {SITE_URL}
    </Link>
  );
}

export function WhatsAppLink() {
  return (
    <Link href="https://wa.me/66630802876" style={linkStyle}>
      +66 63 080 2876
    </Link>
  );
}
