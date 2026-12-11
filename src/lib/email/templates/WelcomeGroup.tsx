import { Hr, Heading, Text } from "@react-email/components";
import type { BookingEmailData } from "../types";
import {
  BookingFooter,
  BookingSummary,
  EmailShell,
  SiteLink,
  WelcomeHeading,
  WelcomeList,
  WelcomeTitle,
  WhatsAppLink,
} from "./parts";

export const WELCOME_GROUP_SUBJECT =
  "Welcome to Chor.Ratchawat Muay Thai – Group Training";

interface Props {
  booking: BookingEmailData;
  packageName: string;
}

// Body copy is written by the gym owner: keep it verbatim.
export function WelcomeGroup({ booking, packageName }: Props) {
  return (
    <EmailShell preview="Welcome to Chor.Ratchawat Muay Thai – Group Training">
      <WelcomeTitle>{WELCOME_GROUP_SUBJECT}</WelcomeTitle>
      <Text>Hello,</Text>
      <Text>
        Thank you for booking your group training sessions with Chor.Ratchawat
        Muay Thai!
      </Text>
      <Text>
        We look forward to welcoming you to our gym. You are welcome to attend
        your sessions at either of our two locations on Koh Samui.
      </Text>

      <WelcomeHeading>🥊 Group Training Schedule</WelcomeHeading>
      <Text>Both gyms follow the same schedule:</Text>
      <WelcomeList
        items={[
          "Monday to Saturday: 9:00 AM – 10:30 AM",
          "Monday to Saturday: 5:00 PM – 6:30 PM",
          "Sunday: Closed",
        ]}
      />
      <Text>
        No additional reservation is needed for regular group classes. Simply
        come to the gym 5min before it starts and join the session!
      </Text>

      <WelcomeHeading>📍 Our Two Gym Locations</WelcomeHeading>
      <Text>
        <strong>1. Bophut Camp – Near Fisherman&apos;s Village</strong>
        <br />
        165/227, Moo1, Soi Sunday, Bophut, Koh Samui, Surat Thani, Thailand.
      </Text>
      <Text>
        <strong>2. Plai Laem Fighter Camp</strong>
        <br />
        20/33, Moo 5, Soi Plai Laem 13, Koh Samui, Surat Thani, Thailand.
      </Text>
      <Text>
        Please make sure you select the correct location in your GPS, as we have
        two separate gyms on the island.
      </Text>
      <Text>
        If you have any questions before your first session, feel free to
        contact us on WhatsApp: <WhatsAppLink />.
      </Text>
      <Text>See you soon at the gym!</Text>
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
