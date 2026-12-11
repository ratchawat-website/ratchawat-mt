import { Hr, Heading, Text } from "@react-email/components";
import type { BookingEmailData } from "../types";
import { ROOM_RESERVATION_POLICY } from "@/content/policies";
import {
  BookingFooter,
  BookingSummary,
  EmailShell,
  mutedStyle,
  SiteLink,
  WelcomeHeading,
  WelcomeList,
  WelcomeTitle,
  WhatsAppLink,
} from "./parts";

export const WELCOME_ACCOMMODATION_SUBJECT =
  "Welcome to Chor.Ratchawat Muay Thai – Accommodation Booking";

interface Props {
  booking: BookingEmailData;
  packageName: string;
}

// Body copy is written by the gym owner: keep it verbatim.
export function WelcomeAccommodation({ booking, packageName }: Props) {
  return (
    <EmailShell preview="Welcome to Chor.Ratchawat Muay Thai – Accommodation Booking">
      <WelcomeTitle>{WELCOME_ACCOMMODATION_SUBJECT}</WelcomeTitle>
      <Text>Hello,</Text>
      <Text>
        Thank you for booking your accommodation with Chor.Ratchawat Muay Thai!
        We are looking forward to welcoming you to Koh Samui.
      </Text>
      <Text>
        Here is some important information to help you prepare for your arrival.
      </Text>

      <WelcomeHeading>📍 Our Camp Location – Plai Laem Fighter Camp</WelcomeHeading>
      <Text>
        20/33, Moo5 Soi Plai Laem 13, Koh Samui, Surat Thani, Thailand.
      </Text>
      <Text>
        Please pay special attention when entering our address into your GPS if
        you are making your own way to the camp. We have two different locations
        on Koh Samui, Bophut Camp and Plai Laem Fighter Camp, so make sure you
        select the Plai Laem location.
      </Text>

      <WelcomeHeading>🚕 Airport Transfer</WelcomeHeading>
      <Text>
        If you would like us to arrange a taxi from Koh Samui Airport to our
        camp, please send us a WhatsApp message with:
      </Text>
      <WelcomeList items={["Your arrival time.", "Your flight number."]} />
      <Text>
        The taxi price is 400 THB, payable directly to the taxi driver upon
        arrival.
      </Text>

      <WelcomeHeading>🕐 Check-in &amp; Check-out</WelcomeHeading>
      <WelcomeList
        items={["Check-in: From 1:00 PM.", "Check-out: Before 11:00 AM."]}
      />
      <Text>
        If you arrive in the morning and would like to join our training
        session, you are welcome to come to the camp, leave your luggage safely
        in our office and take a shower at the gym before your room is ready.
      </Text>
      <Text>
        If you plan to check in after 7:00 PM, please send us a WhatsApp message
        in advance so we can arrange for a staff member to welcome you.
      </Text>

      <WelcomeHeading>💰 Security Deposit – Stays of 30 Days or More</WelcomeHeading>
      <Text>
        A refundable security deposit is required in cash upon arrival, only for
        stays of 30 days or longer:
      </Text>
      <WelcomeList
        items={["Standard Room: 3,000 THB.", "Bungalow: 5,000 THB."]}
      />
      <Text>
        The deposit will be returned at the end of your stay, subject to the
        accommodation inspection and settlement of any outstanding electricity
        charges.
      </Text>

      <WelcomeHeading>⚡ Electricity – Stays of 30 Days or More</WelcomeHeading>
      <Text>
        For stays of 30 days or longer, electricity is charged separately
        according to your actual consumption. Payment must be made in cash at
        the end of each month.
      </Text>
      <Text>
        If you have any questions or need assistance before your arrival, feel
        free to contact us on WhatsApp.
      </Text>
      <Text>We wish you a safe journey and look forward to welcoming you!</Text>
      <Text>
        Best regards,
        <br />
        Chor.Ratchawat Muay Thai Team
        <br />
        WhatsApp: <WhatsAppLink />
        <br />
        Website: <SiteLink />
      </Text>

      <Hr />
      <Heading as="h2">Your booking</Heading>
      <BookingSummary booking={booking} packageName={packageName} />
      <Text style={mutedStyle}>{ROOM_RESERVATION_POLICY}</Text>
      <BookingFooter booking={booking} />
    </EmailShell>
  );
}
