import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
} from "@react-email/components";
import type { BookingEmailData } from "../types";
import { PaymentRows, resolvePayment } from "./parts";

interface Props {
  booking: BookingEmailData;
  packageName: string;
}

export function BookingNotification({ booking, packageName }: Props) {
  return (
    <Html>
      <Head />
      <Preview>
        New booking: {packageName} - {booking.client_name}
      </Preview>
      <Body style={{ fontFamily: "Arial, sans-serif" }}>
        <Container style={{ padding: 24, maxWidth: 560 }}>
          <Heading>New booking received</Heading>

          <Section>
            <Text>
              <strong>Package:</strong> {packageName} ({booking.price_id})
            </Text>
            <Text>
              <strong>Type:</strong> {booking.type}
            </Text>
            <PaymentRows
              payment={resolvePayment(booking)}
              subtotalLabel="Amount (excl. VAT)"
            />
            <Text>
              <strong>Participants:</strong> {booking.num_participants}
            </Text>
          </Section>

          <Hr />

          <Heading as="h2">Dates</Heading>
          {booking.sessions && booking.sessions.length > 1 ? (
            <>
              <Text>
                <strong>Sessions ({booking.sessions.length}):</strong>
              </Text>
              {booking.sessions.map((s) => (
                <Text
                  key={`${s.date}-${s.time_slot}`}
                  style={{ marginLeft: 12 }}
                >
                  {s.date} at {s.time_slot}
                </Text>
              ))}
            </>
          ) : (
            <>
              <Text>
                <strong>Start:</strong> {booking.start_date}
              </Text>
              {booking.time_slot && (
                <Text>
                  <strong>Time slot:</strong> {booking.time_slot}
                </Text>
              )}
            </>
          )}
          {booking.end_date && (
            <Text>
              <strong>End:</strong> {booking.end_date}
            </Text>
          )}
          {booking.camp && (
            <Text>
              <strong>Camp:</strong> {booking.camp}
            </Text>
          )}

          <Hr />

          <Heading as="h2">Client</Heading>
          <Text>
            <strong>Name:</strong> {booking.client_name}
          </Text>
          <Text>
            <strong>Email:</strong> {booking.client_email}
          </Text>
          <Text>
            <strong>Phone:</strong> {booking.client_phone}
          </Text>
          {booking.client_nationality && (
            <Text>
              <strong>Nationality:</strong> {booking.client_nationality}
            </Text>
          )}
          {booking.notes && (
            <Text>
              <strong>Notes:</strong> {booking.notes}
            </Text>
          )}

          <Hr />
          <Text style={{ fontSize: 11, color: "#666" }}>
            Booking ID: {booking.id}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
