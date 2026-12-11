/**
 * Client's Terms & Conditions, VERBATIM (PDF received December 2026, version
 * TERMS_VERSION in policies.ts). Do not rewrite, humanize, or translate:
 * customers accept this exact text with the checkbox at checkout, and it is
 * the evidence used in Stripe disputes. Only the PDF layout is mapped to
 * data (headings, paragraphs, bullet lists) so /terms can render it.
 */

import { DTV_POLICY_DELIVERY, DTV_POLICY_REFUSAL } from "@/content/policies";

export type TermsBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "subheading"; text: string };

export interface TermsSection {
  heading: string;
  blocks: TermsBlock[];
}

export const TERMS_TITLE = "TERMS & CONDITIONS";
export const TERMS_SUBTITLE = "Chor.Ratchawat Muay Thai – Koh Samui, Thailand";

export const TERMS_INTRO =
  "By making a booking or payment with Chor.Ratchawat Muay Thai, the customer confirms that they have read, understood and agreed to the following Terms & Conditions.";

export const TERMS_SECTIONS: TermsSection[] = [
  {
    heading: "1. Prices and VAT",
    blocks: [
      {
        kind: "paragraph",
        text: "All prices displayed on our website are subject to 7% VAT, which will be added to the displayed price at checkout, in accordance with applicable regulations.",
      },
    ],
  },
  {
    heading: "2. Accommodation and Accommodation + Training Packages",
    blocks: [
      {
        kind: "list",
        items: [
          "All accommodation and training packages are designed for one person only.",
          "A second person may stay in the same room free of charge, provided the room's maximum occupancy is respected. However, the second person must pay separately for their own training sessions.",
          "Additional training sessions can be booked and paid for directly through our website or at the gym in cash.",
          "All accommodation bookings are non-refundable and non-exchangeable. No refunds or date changes will be accepted in case of cancellation, early departure or no-show.",
        ],
      },
      { kind: "subheading", text: "Security Deposit for Stays of 30 Days or More" },
      {
        kind: "paragraph",
        text: "For stays of 30 days or longer, a refundable security deposit must be paid in cash upon arrival:",
      },
      {
        kind: "list",
        items: ["Standard Room: 3,000 THB.", "Bungalow: 5,000 THB."],
      },
      {
        kind: "paragraph",
        text: "The deposit will be returned at the end of the stay, provided that:",
      },
      {
        kind: "list",
        items: [
          "All electricity charges have been fully paid.",
          "The accommodation has been inspected and no damage has been found.",
        ],
      },
      {
        kind: "paragraph",
        text: "Any damage to the accommodation or its equipment may be deducted from the security deposit.",
      },
      { kind: "subheading", text: "Electricity Charges" },
      {
        kind: "paragraph",
        text: "For stays of 30 days or longer, electricity is charged separately based on the actual electricity consumption of the accommodation.",
      },
      {
        kind: "paragraph",
        text: "Electricity charges must be paid in cash at the end of each month.",
      },
    ],
  },
  {
    heading: "3. Private Training Sessions",
    blocks: [
      {
        kind: "list",
        items: [
          "Any cancellation or rescheduling request for a private training session must be made at least 24 hours in advance.",
          "Requests made within this timeframe may be eligible for a refund or exchange.",
          "Cancellations or rescheduling requests made less than 24 hours before the scheduled session are non-refundable and non-exchangeable.",
          "Packages of 10 private training sessions are strictly personal and valid for one person only. They cannot be shared or transferred to another person.",
        ],
      },
    ],
  },
  {
    heading: "4. Group Training Classes",
    blocks: [
      {
        kind: "list",
        items: [
          "Group training classes are non-refundable.",
          "Exchanges or changes to a scheduled session may be accepted when necessary, subject to availability and gym approval.",
          "No refund will be provided for missed or unused sessions.",
        ],
      },
    ],
  },
  {
    heading: "5. Training Packages and Memberships",
    blocks: [
      {
        kind: "list",
        items: [
          "Once a customer has attended their first training session, the purchased membership or training package becomes non-refundable.",
          "Once started, memberships and training packages cannot be postponed, suspended or extended.",
          "All memberships and training packages are strictly personal and cannot be transferred to another person.",
        ],
      },
    ],
  },
  {
    heading: "6. Fighter Program",
    blocks: [
      {
        kind: "paragraph",
        text: "The Fighter Program is reserved for practitioners who already have at least an intermediate level of Muay Thai experience.",
      },
      {
        kind: "paragraph",
        text: "Participation is subject to an assessment and approval by our coaches. Our coaching team reserves the right to determine whether a candidate's experience and physical condition are suitable for the intensity of the program.",
      },
    ],
  },
  {
    heading: "7. Safety and Conduct at the Gym",
    blocks: [
      {
        kind: "paragraph",
        text: "All customers and visitors participating in training sessions or using the facilities at Chor.Ratchawat Muay Thai agree to:",
      },
      {
        kind: "list",
        items: [
          "Follow all instructions and safety guidelines provided by our coaches and staff.",
          "Respect the gym's rules, facilities and safety procedures.",
          "Treat other members, coaches, staff and visitors with respect.",
          "Respect all cultures, nationalities and religions.",
          "Maintain respectful behaviour and avoid conflicts.",
          "Never use training sessions or gym facilities to engage in real fights, intimidation, bullying or physical aggression.",
        ],
      },
      {
        kind: "paragraph",
        text: "Any violent, aggressive, discriminatory or dangerous behaviour may result in immediate removal from the gym without a refund of any payments already made.",
      },
    ],
  },
  {
    heading: "8. Acceptance of Terms & Conditions",
    blocks: [
      {
        kind: "paragraph",
        text: "By ticking the acceptance box during the online booking or payment process, the customer confirms that they have read, understood and agreed to all the Terms & Conditions stated above.",
      },
      {
        kind: "paragraph",
        text: "These Terms & Conditions apply to all bookings made with Chor.Ratchawat Muay Thai, whether online or directly at the gym.",
      },
    ],
  },
];

/**
 * Gym-written clauses that sit AFTER the client's section 8 (protective terms
 * kept from the April 2026 /terms page, verbatim from that version). They are
 * not part of the client's PDF; anything here that would contradict sections
 * 1 to 8 (refunds, taxes, reschedules, check-in times, electricity billing)
 * was deliberately left out.
 */
export const ADDITIONAL_TERMS: TermsSection = {
  heading: "Additional terms",
  blocks: [
    {
      kind: "paragraph",
      text: "By completing a booking you confirm that you are at least 18 years old (or booking on behalf of a child you are responsible for) and that you accept these terms.",
    },
    { kind: "subheading", text: "DTV visa packages" },
    {
      kind: "paragraph",
      text: "The 6-month DTV training package fee covers your training and the official enrollment letter prepared by the gym. The 10,000 THB embassy fee is paid separately on the Thai e-visa portal (thaievisa.go.th) and is set by the Thai government, not by us.",
    },
    { kind: "paragraph", text: DTV_POLICY_DELIVERY },
    { kind: "paragraph", text: DTV_POLICY_REFUSAL },
    { kind: "subheading", text: "Training risk and your responsibility" },
    {
      kind: "paragraph",
      text: "Muay Thai is a contact sport. Sparring is optional in group classes and required for the Fighter Program. You train at your own risk. Trainers adjust intensity to your level, but bruises, soreness, and the occasional minor injury are part of the sport.",
    },
    {
      kind: "paragraph",
      text: "Before your first session, tell the trainer about any injury, medical condition, pregnancy, or medication that could affect training. We strongly recommend travel and sports insurance that covers contact sports. We are not liable for injuries resulting from undisclosed medical conditions, ignored trainer instructions, or training under the influence of alcohol or drugs.",
    },
    { kind: "subheading", text: "Accommodation house rules" },
    {
      kind: "paragraph",
      text: "Rooms include water and Wi-Fi. Smoking is not allowed inside any room or the bungalow. Pets are not allowed. Damage caused beyond normal wear is invoiced at cost.",
    },
    { kind: "subheading", text: "Photos and videos" },
    {
      kind: "paragraph",
      text: "We sometimes film and photograph training sessions and fights for our Instagram, Facebook, and website. If you do not want to appear in any of those, tell the trainer at the start of the session and we will keep you out of frame. We do not publish children's names or full faces without parental consent.",
    },
    { kind: "subheading", text: "Liability" },
    {
      kind: "paragraph",
      text: "Our total liability for any claim arising from training, accommodation, or services booked through this site is limited to the amount you paid for that specific booking. Nothing in these terms limits liability for death or personal injury caused by gross negligence on our part, or for any other liability that cannot be excluded under Thai law.",
    },
    { kind: "subheading", text: "Governing law" },
    {
      kind: "paragraph",
      text: "These terms are governed by the laws of the Kingdom of Thailand. Any dispute that cannot be resolved between us directly is subject to the jurisdiction of the courts of Surat Thani Province. If you booked from the EU or the UK, this does not affect any mandatory consumer rights you have under your local law.",
    },
    { kind: "subheading", text: "Changes to these terms" },
    {
      kind: "paragraph",
      text: "We can update these terms when we change how the camp operates or when the law requires it. The version that applies to your booking is the one published on the day you booked, kept on file in our booking records.",
    },
  ],
};
