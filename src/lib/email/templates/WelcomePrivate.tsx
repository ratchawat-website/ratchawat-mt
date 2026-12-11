import { Hr, Heading, Text } from "@react-email/components";
import type { BookingEmailData } from "../types";
import {
  BookingFooter,
  BookingSummary,
  EmailShell,
  SiteLink,
  WelcomeHeading,
  WelcomeTitle,
  WhatsAppLink,
} from "./parts";

export const WELCOME_PRIVATE_SUBJECT =
  "Welcome to Chor.Ratchawat Muay Thai – Private Training";

interface Props {
  booking: BookingEmailData;
  packageName: string;
}

// Body copy is written by the gym owner: keep it verbatim.
export function WelcomePrivate({ booking, packageName }: Props) {
  return (
    <EmailShell preview="Welcome to Chor.Ratchawat Muay Thai – Private Training">
      <WelcomeTitle>{WELCOME_PRIVATE_SUBJECT}</WelcomeTitle>
      <Text>Hello,</Text>
      <Text>
        Thank you for booking your private Muay Thai training session with
        Chor.Ratchawat Muay Thai!
      </Text>
      <Text>We look forward to welcoming you!</Text>

      <WelcomeHeading>🥊 Important – Please Check Your Training Location</WelcomeHeading>
      <Text>
        We have two gyms on Koh Samui. Please make sure to check the location
        selected in your booking confirmation and go to the correct gym.
      </Text>

      <WelcomeHeading>📍 1. Bophut Camp – Near Fisherman&apos;s Village</WelcomeHeading>
      <Text>
        165/227, Moo 1, Soi Sunday, Bophut, Koh Samui, Surat Thani, Thailand.
      </Text>

      <WelcomeHeading>📍 2. Plai Laem Fighter Camp</WelcomeHeading>
      <Text>
        20/33, Moo 5, Soi Plai Laem 13, Koh Samui, Surat Thani, Thailand.
      </Text>
      <Text>
        Please double-check the address in your GPS before leaving, as the two
        camps are in different areas of the island.
      </Text>

      <WelcomeHeading>Cancellation Policy</WelcomeHeading>
      <Text>
        Private training sessions can be cancelled and refunded, or rescheduled,
        provided that the request is made at least 24 hours before the scheduled
        session. Cancellations made less than 24 hours in advance are
        non-refundable.
        <br />
        We recommend arriving 5 minutes before your scheduled private session.
      </Text>
      <Text>
        If you have any questions or need assistance, feel free to contact us on
        WhatsApp: <WhatsAppLink />.
      </Text>
      <Text>See you soon!</Text>
      <Text>
        Best regards,
        <br />
        <br />
        Chor.Ratchawat Muay Thai Team
        <br />
        <SiteLink />
      </Text>

      <Hr />
      <Heading as="h2">Your booking</Heading>
      <BookingSummary booking={booking} packageName={packageName} />
      <BookingFooter booking={booking} />
    </EmailShell>
  );
}
