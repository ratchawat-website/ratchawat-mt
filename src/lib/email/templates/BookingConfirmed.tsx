import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
  Link,
  Hr,
} from "@react-email/components";
import type { BookingEmailData } from "../types";
import { BookingFooter, BookingSummary } from "./parts";
import {
  PRIVATE_CANCELLATION_POLICY,
  ROOM_RESERVATION_POLICY,
} from "@/content/policies";

interface Props {
  booking: BookingEmailData;
  packageName: string;
}

export function BookingConfirmed({ booking, packageName }: Props) {
  const includesAccommodation =
    booking.type === "camp-stay" || booking.price_id.includes("stay");

  return (
    <Html>
      <Head />
      <Preview>
        Your Muay Thai booking at Ratchawat Koh Samui is confirmed
      </Preview>
      <Body
        style={{
          fontFamily: "Inter, Arial, sans-serif",
          backgroundColor: "#0a0a0a",
          color: "#f5f5f5",
        }}
      >
        <Container style={{ padding: 24, maxWidth: 560 }}>
          <Heading style={{ color: "#ff6600" }}>Booking confirmed</Heading>
          <Text>Hi {booking.client_name},</Text>
          <Text>
            Thanks for booking with Ratchawat Muay Thai in Koh Samui. Your
            training is locked in. Here is your summary.
          </Text>

          <BookingSummary booking={booking} packageName={packageName} />

          {booking.type === "private" && (
            <Text style={{ fontSize: 12, color: "#999" }}>
              {PRIVATE_CANCELLATION_POLICY}
            </Text>
          )}
          {includesAccommodation && (
            <Text style={{ fontSize: 12, color: "#999" }}>
              {ROOM_RESERVATION_POLICY}
            </Text>
          )}

          <Hr />

          <Heading as="h2">What happens next</Heading>
          <Text>
            Show up 10 minutes before your first session. Bring shorts and a
            t-shirt. We provide gloves, shin guards, and wraps.
          </Text>

          <Heading as="h3">Address</Heading>
          <Text>
            <Link href="https://maps.google.com/?q=Plai+Laem+Muay+Thai+Koh+Samui">
              Plai Laem camp - Plai Laem Soi 13
            </Link>
            {" · "}
            <Link href="https://maps.google.com/?q=Bo+Phut+Muay+Thai+Koh+Samui">
              Bo Phut camp - Soi Sunday
            </Link>
          </Text>

          <Heading as="h3">Need to reach us</Heading>
          <Text>
            WhatsApp:{" "}
            <Link href="https://wa.me/66630802876">+66 63 080 2876</Link>
          </Text>
          <Text>
            Email:{" "}
            <Link href="mailto:chor.ratchawat@gmail.com">
              chor.ratchawat@gmail.com
            </Link>
          </Text>

          <BookingFooter booking={booking} />
        </Container>
      </Body>
    </Html>
  );
}
