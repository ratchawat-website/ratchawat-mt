export type BookingType =
  | "training"
  | "private"
  | "camp-stay"
  | "fighter"
  | "dtv";

export type PriceCategory =
  | "group"
  | "kids"
  | "resident"
  | "private-adult"
  | "private-kids"
  | "bodyweight"
  | "fighter"
  | "accommodation"
  | "camp-stay"
  | "dtv";

export interface PriceItem {
  id: string;
  name: string;
  nameShort: string;
  category: PriceCategory;
  price: number | null;
  priceTodo?: string;
  currency: "THB";
  unit: string;
  description: string;
  includes: string[];
  notes?: string;
  popular?: boolean;
  bookingType: BookingType;
  /** How the amount scales with participants. Absent = "per-person". */
  billing?: "per-person" | "flat";
  /** Trainer capacity consumed per booking. Absent = "per-session" (1 trainer). */
  capacity?: "per-participant" | "per-session";
  /** Allowed participant range for the booking form. Absent = exactly 1. */
  participants?: { min: number; max: number };
  /** Superseded item: hidden from wizards, pages, and Stripe seed. Kept so
   * historic bookings still resolve via getPriceById. */
  archived?: boolean;
  stripeProductIdTest?: string;
  stripePriceIdTest?: string;
  stripeProductIdLive?: string;
  stripePriceIdLive?: string;
}

/**
 * Returns true if the current Stripe environment is LIVE mode.
 * Determined by the STRIPE_SECRET_KEY prefix.
 */
export function isStripeLiveMode(): boolean {
  return process.env.STRIPE_SECRET_KEY?.startsWith("sk_live_") ?? false;
}

/**
 * Returns the Stripe price ID for the current mode (test or live).
 */
export function getStripePriceId(item: PriceItem): string | undefined {
  return isStripeLiveMode() ? item.stripePriceIdLive : item.stripePriceIdTest;
}

/**
 * Returns the Stripe product ID for the current mode (test or live).
 */
export function getStripeProductId(item: PriceItem): string | undefined {
  return isStripeLiveMode() ? item.stripeProductIdLive : item.stripeProductIdTest;
}

export const PRICES: PriceItem[] = [
  // --- GROUP TRAINING (ADULT) ---
  {
    id: "drop-in-adult",
    stripeProductIdLive: "prod_UQ39bJ9bD4ZL9L",
    stripePriceIdLive: "price_1TRD39Ru1Uc6NzUvtZVJAY26",
    stripeProductIdTest: "prod_UJh4fbwG6ygUrF",
    stripePriceIdTest: "price_1TL3gARu1Uc6NzUvSgLsgmaY",
    name: "Drop-in Session (Adult)",
    nameShort: "Drop-in",
    category: "group",
    price: 400,
    currency: "THB",
    unit: "session",
    description: "Single group Muay Thai class. Morning or afternoon. No commitment.",
    includes: [
      "1 group class (morning or afternoon)",
      "All equipment provided",
      "Access to Bo Phut or Plai Laem",
    ],
    bookingType: "training",
  },
  {
    id: "group-5-class-pack",
    stripeProductIdLive: "prod_VmwG9bIoFTaPDP",
    stripePriceIdLive: "price_1UlMNrRu1Uc6NzUvQP484ogw",
    stripeProductIdTest: "prod_VmvmPGg4VbFWLo",
    stripePriceIdTest: "price_1UlLuZRu1Uc6NzUvHhwktRKr",
    name: "5 Group Classes Pack",
    nameShort: "5 Classes",
    category: "group",
    price: 1600,
    currency: "THB",
    unit: "5 classes",
    description:
      "5 group Muay Thai classes for 1,600 THB. Use within 2 weeks of your start date.",
    includes: [
      "5 group classes (morning or afternoon)",
      "Use within 2 weeks",
      "All equipment provided",
      "Both locations",
    ],
    bookingType: "training",
  },
  {
    id: "weekly-1x",
    stripeProductIdLive: "prod_UQ3932FZmwqVb1",
    stripePriceIdLive: "price_1TRD3BRu1Uc6NzUvkhc3AX8l",
    stripeProductIdTest: "prod_UJh4CP5HQSTSqk",
    stripePriceIdTest: "price_1TL3gBRu1Uc6NzUv83Hbyk6Y",
    name: "1 Week — 1 Session/Day",
    nameShort: "1 Week (1x/day)",
    category: "group",
    price: 2000,
    currency: "THB",
    unit: "week",
    description: "One week of training, one session per day (5 days).",
    includes: [
      "5 group sessions",
      "Morning or afternoon choice",
      "All equipment provided",
      "Both locations",
    ],
    bookingType: "training",
  },
  {
    id: "weekly-2x",
    stripeProductIdLive: "prod_UQ39ySbLkrhztS",
    stripePriceIdLive: "price_1TRD3CRu1Uc6NzUvfZXduyXe",
    stripeProductIdTest: "prod_UJh4QBRiRLrJt7",
    stripePriceIdTest: "price_1TL3gBRu1Uc6NzUv8rRlkrBC",
    name: "1 Week — 2 Sessions/Day",
    nameShort: "1 Week (2x/day)",
    category: "group",
    price: 3000,
    currency: "THB",
    unit: "week",
    description: "One week of training, morning and afternoon every day.",
    includes: [
      "10 group sessions",
      "Morning + afternoon",
      "All equipment provided",
      "Both locations",
    ],
    bookingType: "training",
  },
  {
    id: "biweekly-1x",
    stripeProductIdLive: "prod_UQ39AOlPWOXOzh",
    stripePriceIdLive: "price_1TRD3DRu1Uc6NzUvaBIWbQi0",
    stripeProductIdTest: "prod_UJh4VvVcXVZEc5",
    stripePriceIdTest: "price_1TL3gCRu1Uc6NzUvijdQUZ76",
    name: "2 Weeks — 1 Session/Day",
    nameShort: "2 Weeks (1x/day)",
    category: "group",
    price: 3500,
    currency: "THB",
    unit: "2 weeks",
    description: "Two weeks of training, one session per day.",
    includes: [
      "10 group sessions",
      "Morning or afternoon choice",
      "All equipment provided",
      "Both locations",
    ],
    bookingType: "training",
  },
  {
    id: "biweekly-2x",
    stripeProductIdLive: "prod_UQ39Xw3BjBY3oB",
    stripePriceIdLive: "price_1TRD3DRu1Uc6NzUvTuN1iBwR",
    stripeProductIdTest: "prod_UJh4USRFja6dBB",
    stripePriceIdTest: "price_1TL3gDRu1Uc6NzUv1JfSXzm5",
    name: "2 Weeks — 2 Sessions/Day",
    nameShort: "2 Weeks (2x/day)",
    category: "group",
    price: 5500,
    currency: "THB",
    unit: "2 weeks",
    description: "Two weeks of training, morning and afternoon every day.",
    includes: [
      "20 group sessions",
      "Morning + afternoon",
      "All equipment provided",
      "Both locations",
    ],
    bookingType: "training",
  },
  {
    id: "monthly-1x",
    stripeProductIdLive: "prod_UQ39NLAv6ccFbD",
    stripePriceIdLive: "price_1TRD3ERu1Uc6NzUvXbklitRS",
    stripeProductIdTest: "prod_UJh4tcv5VCdNFj",
    stripePriceIdTest: "price_1TL3gERu1Uc6NzUvwlwr6UwK",
    name: "Monthly — 1 Session/Day",
    nameShort: "Monthly (1x/day)",
    category: "group",
    price: 5500,
    currency: "THB",
    unit: "month",
    description: "One month of training, one session per day. Best value for regular training.",
    includes: [
      "Unlimited 1x/day group sessions",
      "Morning or afternoon choice",
      "All equipment provided",
      "Both locations",
    ],
    popular: true,
    bookingType: "training",
  },
  {
    id: "monthly-2x",
    stripeProductIdLive: "prod_UQ39tImtug8HdL",
    stripePriceIdLive: "price_1TRD3FRu1Uc6NzUv08HWo6VO",
    stripeProductIdTest: "prod_UJh4L3MEKITK8L",
    stripePriceIdTest: "price_1TL3gFRu1Uc6NzUvLOHIOWeb",
    name: "Monthly — 2 Sessions/Day",
    nameShort: "Monthly (2x/day)",
    category: "group",
    price: 7000,
    currency: "THB",
    unit: "month",
    description: "One month of training, morning and afternoon every day. Maximum progress.",
    includes: [
      "Unlimited 2x/day group sessions",
      "Morning + afternoon",
      "All equipment provided",
      "Both locations",
    ],
    bookingType: "training",
  },

  // --- GROUP TRAINING (KIDS 8-13) ---
  {
    id: "drop-in-kids",
    stripeProductIdLive: "prod_UQ392aGxd98N1k",
    stripePriceIdLive: "price_1TRD3GRu1Uc6NzUv3J4Xt7HQ",
    stripeProductIdTest: "prod_UJh4gSFTIJxxtY",
    stripePriceIdTest: "price_1TL3gHRu1Uc6NzUvM8naG1Zn",
    name: "Drop-in Session (Kids 8-13)",
    nameShort: "Kids Drop-in",
    category: "kids",
    price: 300,
    currency: "THB",
    unit: "session",
    description: "Single kids Muay Thai class. Ages 8-13.",
    includes: [
      "1 kids group class",
      "All equipment provided",
      "Dedicated kids trainer",
    ],
    bookingType: "training",
  },
  {
    id: "monthly-kids",
    stripeProductIdLive: "prod_UQ39vxYtnlI0bg",
    stripePriceIdLive: "price_1TRD3HRu1Uc6NzUvaOCpBpXf",
    stripeProductIdTest: "prod_UJh4xE2AR2ebdg",
    stripePriceIdTest: "price_1TL3gHRu1Uc6NzUvzC4sqdAr",
    name: "Monthly Unlimited (Kids 8-13)",
    nameShort: "Kids Monthly",
    category: "kids",
    price: 2500,
    currency: "THB",
    unit: "month",
    description: "Unlimited kids group sessions for one month. Ages 8-13.",
    includes: [
      "Unlimited kids group sessions",
      "All equipment provided",
      "Progress tracking",
    ],
    popular: true,
    bookingType: "training",
  },

  // --- RESIDENT (KOH SAMUI) ---
  {
    id: "resident-monthly",
    stripeProductIdLive: "prod_UQ39bsWnHDziaK",
    stripePriceIdLive: "price_1TRD3IRu1Uc6NzUvoq60oYwC",
    stripeProductIdTest: "prod_ULq6vblPmCin40",
    stripePriceIdTest: "price_1TN8QNRu1Uc6NzUv6dv3JV9X",
    name: "Resident Monthly (1x/day)",
    nameShort: "Resident Monthly",
    category: "resident",
    price: 3000,
    currency: "THB",
    unit: "month",
    description: "For Koh Samui residents. One session per day for one month. Mon-Sat (closed Sunday).",
    includes: [
      "1 group session per day",
      "6 days a week",
      "Both locations",
      "All equipment provided",
    ],
    notes: "Proof of Koh Samui residency required.",
    popular: true,
    bookingType: "training",
  },

  // --- PRIVATE LESSONS (ADULT) ---
  {
    id: "private-adult-solo",
    stripeProductIdLive: "prod_UQ39owOxBWuLAA",
    stripePriceIdLive: "price_1TszRlRu1Uc6NzUvhreCsHyX",
    stripeProductIdTest: "prod_UJh4kc75JQna2q",
    stripePriceIdTest: "price_1Tsuv3Ru1Uc6NzUv3yUmmw5J",
    name: "Private Lesson 1-on-1 (Adult)",
    nameShort: "Private 1-on-1",
    category: "private-adult",
    price: 1000,
    currency: "THB",
    unit: "session",
    description: "60-minute private session with a dedicated trainer. Fully personalized.",
    includes: [
      "60 minutes 1-on-1",
      "Tailored to your level and goals",
      "All equipment provided",
    ],
    capacity: "per-participant",
    participants: { min: 1, max: 6 },
    bookingType: "private",
  },
  {
    id: "private-adult-10pack",
    stripeProductIdLive: "prod_UskxlV53bJjgOj",
    stripePriceIdLive: "price_1TszRfRu1Uc6NzUvJJVa6LhQ",
    stripeProductIdTest: "prod_UsgH6FYQQEyA7Z",
    stripePriceIdTest: "price_1TsuuzRu1Uc6NzUvsbdwntFf",
    name: "Private 1-on-1 Pack, 10 Sessions (Adult)",
    nameShort: "Private 10-Pack",
    category: "private-adult",
    price: 9000,
    currency: "THB",
    unit: "10 sessions",
    description:
      "Ten 60-minute private sessions at a pack rate (save 1,000 THB). Book your first session online, then schedule the other nine directly with the camp.",
    includes: [
      "10 private sessions of 60 minutes",
      "First session booked online, 9 more scheduled with the camp",
      "All equipment provided",
    ],
    notes: "Pack rate. First session booked at checkout; the remaining 9 are scheduled at the camp or on WhatsApp.",
    billing: "flat",
    bookingType: "private",
  },
  {
    id: "private-adult-group",
    stripeProductIdLive: "prod_UQ39nAneq8uwpM",
    stripePriceIdLive: "price_1Ttm7ORu1Uc6NzUvAavz792d",
    stripeProductIdTest: "prod_UJh47v38QjpAfA",
    stripePriceIdTest: "price_1Ttm2QRu1Uc6NzUvcYVrgzBz",
    name: "Private Group 2-3 (Adult)",
    nameShort: "Private Group",
    category: "private-adult",
    price: 700,
    currency: "THB",
    unit: "person/session",
    description: "Private session for 2-3 people with one trainer (3 people max). Price per person.",
    includes: [
      "60 minutes with 1 trainer",
      "For 2-3 participants (3 max)",
      "All equipment provided",
    ],
    notes: "Price per person. Minimum 2, maximum 3 participants.",
    participants: { min: 2, max: 3 },
    bookingType: "private",
  },

  // --- PRIVATE LESSONS (KIDS) ---
  {
    id: "private-kids-solo",
    stripeProductIdLive: "prod_UQ395g1pkRYDgX",
    stripePriceIdLive: "price_1TRD3LRu1Uc6NzUvgDqsyHae",
    stripeProductIdTest: "prod_UJh4BkRQsTY603",
    stripePriceIdTest: "price_1TL3gMRu1Uc6NzUvFopE0wpO",
    name: "Private Lesson 1-on-1 (Kids)",
    nameShort: "Private Kids 1-on-1",
    category: "private-kids",
    price: 600,
    currency: "THB",
    unit: "session",
    description: "60-minute private kids session. Ages 8-13. Focused individual attention.",
    includes: [
      "60 minutes 1-on-1",
      "Kids-specific training",
      "All equipment provided",
    ],
    capacity: "per-participant",
    participants: { min: 1, max: 6 },
    bookingType: "private",
  },
  {
    id: "private-kids-group",
    stripeProductIdLive: "prod_UQ39i83UkG3lrN",
    stripePriceIdLive: "price_1TRD3MRu1Uc6NzUvVGhrPMgV",
    stripeProductIdTest: "prod_UJh4A9p61wAlWG",
    stripePriceIdTest: "price_1TL3gNRu1Uc6NzUv0rpMvyh7",
    name: "Private Group 2-3 (Kids)",
    nameShort: "Private Kids Group",
    category: "private-kids",
    price: 400,
    currency: "THB",
    unit: "kid/session",
    description: "Private kids session for 2-3 children with one trainer (3 kids max). Price per kid.",
    includes: [
      "60 minutes with 1 trainer",
      "For 2-3 kids aged 3-13 (3 max)",
      "All equipment provided",
    ],
    notes: "Price per kid. Minimum 2, maximum 3 participants. Under 8, private only.",
    participants: { min: 2, max: 3 },
    bookingType: "private",
  },

  // --- BODYWEIGHT AREA ---
  {
    id: "bodyweight-dropin",
    name: "Bodyweight Area Drop-in",
    nameShort: "Bodyweight Drop-in",
    category: "bodyweight",
    price: 100,
    currency: "THB",
    unit: "session",
    description: "Access to the bodyweight training area with equipment. No class, train at your own pace.",
    includes: [
      "Full equipment access",
      "Bodyweight area",
    ],
    bookingType: "training",
  },
  {
    id: "bodyweight-monthly",
    name: "Bodyweight Area Monthly",
    nameShort: "Bodyweight Monthly",
    category: "bodyweight",
    price: 900,
    currency: "THB",
    unit: "month",
    description: "Unlimited monthly access to the bodyweight training area with equipment.",
    includes: [
      "Unlimited equipment access",
      "Bodyweight area",
    ],
    bookingType: "training",
  },

  // --- FIGHTER PROGRAM ---
  {
    id: "fighter-monthly",
    stripeProductIdLive: "prod_UQ39xbLUk5bqGh",
    stripePriceIdLive: "price_1TRD3MRu1Uc6NzUv5pJdXXij",
    stripeProductIdTest: "prod_UJh4O6smKPIYsg",
    stripePriceIdTest: "price_1TL3gNRu1Uc6NzUvzlmTzvWd",
    name: "Fighter Program (Monthly)",
    nameShort: "Fighter Program",
    category: "fighter",
    price: 9500,
    currency: "THB",
    unit: "month",
    description: "Intensive monthly fighter program for athletes preparing to compete.",
    includes: [
      "Training 2x per day",
      "Weekly stretch and yoga class",
      "Weekly ice bath",
      "Fight organization and matchmaking",
      "Corner support on fight day",
      "Full conditioning program",
    ],
    bookingType: "fighter",
  },

  // --- ACCOMMODATION + TRAINING (PLAI LAEM ONLY) ---
  {
    id: "camp-stay-1week",
    stripeProductIdLive: "prod_UQ39fpssgNHVci",
    stripePriceIdLive: "price_1TRD3NRu1Uc6NzUvH02ZbT4c",
    stripeProductIdTest: "prod_UJh4o6oaXIjRTW",
    stripePriceIdTest: "price_1TL3gORu1Uc6NzUvnurFcy0E",
    name: "Camp Stay — 1 Week (Room)",
    nameShort: "Camp Stay 1 Week (Room)",
    category: "camp-stay",
    price: 8000,
    currency: "THB",
    unit: "week",
    description: "1 week training + accommodation at Plai Laem. All-inclusive except food.",
    includes: [
      "7 nights accommodation at Plai Laem",
      "Unlimited group training sessions",
      "Electricity included",
      "Wi-Fi",
    ],
    notes: "Plai Laem camp only. Electricity included for weekly stays.",
    bookingType: "camp-stay",
    archived: true,
  },
  {
    id: "camp-stay-2weeks",
    stripeProductIdLive: "prod_UQ39O7NGK8TrbV",
    stripePriceIdLive: "price_1TRD3ORu1Uc6NzUv1f9AVnuG",
    stripeProductIdTest: "prod_UJh45hlO9IayCF",
    stripePriceIdTest: "price_1TL3gPRu1Uc6NzUvg1pqGorN",
    name: "Camp Stay — 2 Weeks (Room)",
    nameShort: "Camp Stay 2 Weeks (Room)",
    category: "camp-stay",
    price: 15000,
    currency: "THB",
    unit: "2 weeks",
    description: "2 weeks training + accommodation at Plai Laem.",
    includes: [
      "14 nights accommodation at Plai Laem",
      "Unlimited group training sessions",
      "Electricity included",
      "Wi-Fi",
    ],
    notes: "Plai Laem camp only. Electricity included for weekly stays.",
    popular: true,
    bookingType: "camp-stay",
    archived: true,
  },
  {
    id: "camp-stay-1month",
    stripeProductIdLive: "prod_UQ39hLmxRvqhGU",
    stripePriceIdLive: "price_1TRD3PRu1Uc6NzUv4vIa8LWR",
    stripeProductIdTest: "prod_UJh4aT5o6LteUz",
    stripePriceIdTest: "price_1TL3gQRu1Uc6NzUvxoKyvZpw",
    name: "Camp Stay - 1 Month (Room)",
    nameShort: "Camp Stay 1 Month (Room)",
    category: "camp-stay",
    price: 18000,
    currency: "THB",
    unit: "month",
    description: "1 month training + standard room at Plai Laem. Best long-stay value.",
    includes: [
      "30 nights in a standard room at Plai Laem",
      "Unlimited group training sessions",
      "Wi-Fi",
    ],
    notes: "Plai Laem camp only. Electricity charged separately for monthly stays.",
    bookingType: "camp-stay",
    archived: true,
  },
  {
    id: "camp-stay-bungalow-monthly",
    stripeProductIdLive: "prod_UQ39V05toGzoLb",
    stripePriceIdLive: "price_1TRD3QRu1Uc6NzUvYD10StqY",
    stripeProductIdTest: "prod_UJh4vu405OIsux",
    stripePriceIdTest: "price_1TL3gRRu1Uc6NzUvjfriPKij",
    name: "Camp Stay - 1 Month (Bungalow)",
    nameShort: "Camp Stay 1 Month (Bungalow)",
    category: "camp-stay",
    price: 23000,
    currency: "THB",
    unit: "month",
    description: "1 month training + the private bungalow at Plai Laem. King bed, kitchenette, private terrace over the pool. Only 1 bungalow available on-site.",
    includes: [
      "30 nights in the private bungalow at Plai Laem",
      "Unlimited group training sessions",
      "Wi-Fi",
    ],
    notes: "Plai Laem camp only. Electricity charged separately. Only 1 bungalow available.",
    bookingType: "camp-stay",
    archived: true,
  },

  // --- FIGHTER PROGRAM + ACCOMMODATION ---
  {
    id: "fighter-stay-room-monthly",
    stripeProductIdLive: "prod_UQ39cv8wj2lvDw",
    stripePriceIdLive: "price_1TRD3RRu1Uc6NzUvZpzbuiLT",
    stripeProductIdTest: "prod_UJh4sXBzENDjwN",
    stripePriceIdTest: "price_1TL3gSRu1Uc6NzUvgqxHaCps",
    name: "Fighter Program + Room (Monthly)",
    nameShort: "Fighter + Room",
    category: "camp-stay",
    price: 20000,
    currency: "THB",
    unit: "month",
    description: "Fighter program plus standard room at Plai Laem for 1 month. All-in-one tier for serious athletes.",
    includes: [
      "Fighter program (2x/day training, weekly stretch/yoga, weekly ice bath, fight organization, fight support)",
      "30 nights in a standard room at Plai Laem",
      "Wi-Fi",
    ],
    notes: "Plai Laem camp only. Electricity charged separately.",
    bookingType: "fighter",
    archived: true,
  },
  {
    id: "fighter-stay-bungalow-monthly",
    stripeProductIdLive: "prod_UQ39jtKaTvxkR0",
    stripePriceIdLive: "price_1TRD3SRu1Uc6NzUvwBtntXGH",
    stripeProductIdTest: "prod_UJh4Z54nNAmlWn",
    stripePriceIdTest: "price_1TL3gTRu1Uc6NzUvatELfWUz",
    name: "Fighter Program + Bungalow (Monthly)",
    nameShort: "Fighter + Bungalow",
    category: "camp-stay",
    price: 25500,
    currency: "THB",
    unit: "month",
    description: "Fighter program plus the private bungalow at Plai Laem for 1 month. Premium tier with full kitchenette and terrace. Only 1 bungalow on-site.",
    includes: [
      "Fighter program (2x/day training, weekly stretch/yoga, weekly ice bath, fight organization, fight support)",
      "30 nights in the private bungalow at Plai Laem",
      "Wi-Fi",
    ],
    notes: "Plai Laem camp only. Electricity charged separately. Only 1 bungalow available on-site.",
    bookingType: "fighter",
    archived: true,
  },

  // --- DTV (DESTINATION THAILAND VISA) ---
  {
    id: "dtv-6m-2x",
    stripeProductIdLive: "prod_UQ39OSrZnNfDu1",
    stripePriceIdLive: "price_1TRD3TRu1Uc6NzUvlozpAtXk",
    stripeProductIdTest: "prod_ULq6zbKfLZPmDu",
    stripePriceIdTest: "price_1TN8QPRu1Uc6NzUvW1lu8xqG",
    name: "DTV 6-Month Training — 2 sessions/week",
    nameShort: "DTV 2x/week",
    category: "dtv",
    price: 20000,
    currency: "THB",
    unit: "6 months",
    description: "DTV visa training package. 2 group sessions per week for 6 months. Includes official enrollment letter for your DTV application.",
    includes: [
      "2 group sessions per week",
      "6 months of training",
      "Training at both camps (Bo Phut + Plai Laem)",
      "Free access to the bodyweight area",
      "Full assistance with DTV visa documents",
    ],
    notes: "Documents delivered within 24h of payment (business days). If the visa is refused: 50% refund within 3 weeks of payment with official proof, plus a 50% training voucher.",
    bookingType: "dtv",
  },
  {
    id: "dtv-6m-4x",
    stripeProductIdLive: "prod_UQ39E1w8mlcEOh",
    stripePriceIdLive: "price_1TRD3TRu1Uc6NzUv8WDIz5L1",
    stripeProductIdTest: "prod_ULq62BJNOUYXM4",
    stripePriceIdTest: "price_1TN8QSRu1Uc6NzUvoure00Gl",
    name: "DTV 6-Month Training — 4 sessions/week",
    nameShort: "DTV 4x/week",
    category: "dtv",
    price: 25000,
    currency: "THB",
    unit: "6 months",
    description: "DTV visa training package. 4 group sessions per week for 6 months. Includes official enrollment letter for your DTV application.",
    includes: [
      "4 group sessions per week",
      "6 months of training",
      "Training at both camps (Bo Phut + Plai Laem)",
      "Free access to the bodyweight area",
      "Full assistance with DTV visa documents",
    ],
    notes: "Documents delivered within 24h of payment (business days). If the visa is refused: 50% refund within 3 weeks of payment with official proof, plus a 50% training voucher.",
    popular: true,
    bookingType: "dtv",
  },
  {
    id: "dtv-6m-unlimited",
    stripeProductIdLive: "prod_UQ39BLXafzsVyT",
    stripePriceIdLive: "price_1TszRpRu1Uc6NzUvLyCZLn4m",
    stripeProductIdTest: "prod_ULq6MBRnzz8Fe7",
    stripePriceIdTest: "price_1TsuyVRu1Uc6NzUvClUrQmKo",
    name: "DTV 6-Month Training — Unlimited",
    nameShort: "DTV Unlimited",
    category: "dtv",
    price: 35000,
    currency: "THB",
    unit: "6 months",
    description: "DTV visa training package. Unlimited group training (1-2 sessions per day) for 6 months. Fighter Program not included. Includes official enrollment letter for your DTV application.",
    includes: [
      "Unlimited group training (1-2 sessions per day)",
      "6 months of training",
      "Training at both camps (Bo Phut + Plai Laem)",
      "Free access to the bodyweight area",
      "Full assistance with DTV visa documents",
      "Fighter Program not included",
    ],
    notes: "Documents delivered within 24h of payment (business days). If the visa is refused: 50% refund within 3 weeks of payment with official proof, plus a 50% training voucher.",
    bookingType: "dtv",
  },
];

// Convenience helpers
export const getPriceById = (id: string): PriceItem | undefined =>
  PRICES.find((p) => p.id === id);

export const getPricesByCategory = (category: PriceCategory): PriceItem[] =>
  PRICES.filter((p) => p.category === category && !p.archived);

export const getPricesByBookingType = (type: BookingType): PriceItem[] =>
  PRICES.filter((p) => p.bookingType === type && !p.archived);

export const formatPrice = (item: PriceItem): string =>
  item.price !== null
    ? `${item.price.toLocaleString("en-US")} THB`
    : (item.priceTodo ?? "Contact us");
