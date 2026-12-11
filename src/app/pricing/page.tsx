import { generatePageMeta } from "@/lib/seo/meta";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import GlassCard from "@/components/ui/GlassCard";
import CTABanner from "@/components/ui/CTABanner";
import JsonLd from "@/components/seo/JsonLd";
import {
  organizationSchema,
  courseSchema,
  offerCatalogSchema,
} from "@/components/seo/SchemaOrg";
import { Check } from "lucide-react";
import Link from "next/link";
import { getPriceById } from "@/content/pricing";
import { getRateCard } from "@/content/stay-pricing";
import {
  DTV_POLICY_REFUSAL,
  PURCHASE_NO_REFUND_POLICY,
  GROUP_CLASS_POLICY,
  ELECTRICITY_BILLING_NOTE,
} from "@/content/policies";
import VatNote from "@/components/ui/VatNote";

const dtv2x = getPriceById("dtv-6m-2x")!;
const dtv4x = getPriceById("dtv-6m-4x")!;
const dtvUnlimited = getPriceById("dtv-6m-unlimited")!;
const privateAdultSolo = getPriceById("private-adult-solo")!;
const privateAdult10 = getPriceById("private-adult-10pack")!;
const privateAdultGroup = getPriceById("private-adult-group")!;
const privateKidsSolo = getPriceById("private-kids-solo")!;
const privateKidsGroup = getPriceById("private-kids-group")!;

// Stay prices come from the tiered rate cards; nothing hard-coded below.
const roomNormal = getRateCard("room", "normal")!;
const bungalowNormal = getRateCard("bungalow", "normal")!;
const roomFighter = getRateCard("room", "fighter")!;
const bungalowFighter = getRateCard("bungalow", "fighter")!;

const fmt = (n: number) => n.toLocaleString("en-US");

export const metadata = generatePageMeta({
  title: "Muay Thai Prices Koh Samui | Ratchawat - From 400 THB",
  description:
    "Muay Thai prices at Ratchawat Koh Samui. Drop-in 400 THB, weekly and monthly packages, private 1,000 THB, fighter 9,500 THB. No hidden fees.",
  path: "/pricing",
});

const included = [
  "Experienced Thai trainers",
  "Full equipment provided",
  "Ring access",
  "Bag stations and pads",
  "Conditioning area",
  "Access to both Bo Phut and Plai Laem locations",
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          courseSchema({
            name: "Muay Thai Training at Ratchawat",
            description:
              "Muay Thai group classes, private lessons, kids programs, and fighter training at Chor Ratchawat Gym in Koh Samui.",
            url: "https://ratchawatmuaythai.com/pricing",
            offers: {
              price: 400,
              priceCurrency: "THB",
            },
          }),
          offerCatalogSchema({
            name: "Ratchawat Muay Thai Training Packages",
            description: "Training packages at Chor Ratchawat Muay Thai Gym, Koh Samui",
            offers: [
              { name: "Drop-in Session (Adult)", price: 400, description: "Single adult group class" },
              { name: "Drop-in Session (Kids)", price: 300, description: "Single kids group class" },
              { name: "Weekly Package 1x/day", price: 2000, description: "1 session per day for one week" },
              { name: "Weekly Package 2x/day", price: 3000, description: "2 sessions per day for one week" },
              { name: "Monthly Package 1x/day", price: 5500, description: "1 session per day for one month" },
              { name: "Monthly Package 2x/day", price: 7000, description: "2 sessions per day for one month" },
              { name: "Private Lesson Adult 1-on-1", price: privateAdultSolo.price!, description: "60-minute solo private session" },
              { name: "Private 10-Session Pack Adult 1-on-1", price: privateAdult10.price!, description: "Ten 60-minute solo private sessions" },
              { name: "Private Lesson Adult Group", price: privateAdultGroup.price!, description: "60-minute private session for 2-3 people, price per person" },
              { name: "Private Lesson Kids 1-on-1", price: privateKidsSolo.price!, description: "60-minute solo private session for kids" },
              { name: "Private Lesson Kids Group", price: privateKidsGroup.price!, description: "60-minute group private session for kids, price per kid" },
              { name: "Fighter Program Monthly", price: 9500, description: "Full fighter prep: 2x/day training, yoga, ice bath, fight organisation and corner support" },
              { name: "Resident Monthly (1x/day)", price: 3000, description: "Monthly 1 session per day for Koh Samui residents" },
              { name: "DTV 6-Month Training, 2 sessions/week", price: dtv2x.price!, description: "DTV visa package, 2 sessions/week for 6 months" },
              { name: "DTV 6-Month Training, 4 sessions/week", price: dtv4x.price!, description: "DTV visa package, 4 sessions/week for 6 months" },
              { name: "DTV 6-Month Training, Unlimited", price: dtvUnlimited.price!, description: "DTV visa package, unlimited group training for 6 months (Fighter Program not included)" },
              { name: "Bodyweight Area Drop-in", price: 100, description: "Single-day access to bodyweight area" },
              { name: "Bodyweight Area Monthly", price: 900, description: "Monthly access to bodyweight area" },
              { name: "Camp Stay Room, 7 nights", price: roomNormal.tiers[0].basePrice, description: "7 nights in a standard room at Plai Laem with unlimited group training, flexible dates" },
              { name: "Camp Stay Room, 1 month", price: roomNormal.tiers[2].basePrice, description: "30 nights in a standard room at Plai Laem with unlimited group training, flexible dates" },
              { name: "Camp Stay Bungalow, 1 month", price: bungalowNormal.tiers[0].basePrice, description: "30 nights in the private bungalow at Plai Laem with unlimited group training, flexible dates" },
              { name: "Fighter Program + Room, 1 month", price: roomFighter.tiers[0].basePrice, description: "Fighter program plus 30 nights in a standard room at Plai Laem" },
              { name: "Fighter Program + Bungalow, 1 month", price: bungalowFighter.tiers[0].basePrice, description: "Fighter program plus 30 nights in the private bungalow at Plai Laem" },
            ],
          }),
        ]}
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Pricing", href: "/pricing" }]}
      />

      {/* Page Header */}
      <section className="py-12 sm:py-16 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface">
            Muay Thai Training Prices
          </h1>
          <p className="mt-4 text-on-surface-variant text-lg max-w-2xl mx-auto">
            Drop-in, weekly, monthly, plus stay and visa packages.
            All prices include access to both Bo Phut and Plai Laem camps.
          </p>
          <VatNote className="mt-5" />
        </div>
      </section>

      {/* Drop-in Sessions */}
      <section className="pb-16 sm:pb-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">SINGLE CLASS</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-8">
            Drop-in Sessions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Adult Drop-in */}
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                Adult
              </h3>
              <div className="mb-4">
                <span className="font-serif text-4xl lg:text-5xl font-bold text-primary">
                  400 THB
                </span>
                <span className="text-on-surface-variant text-sm ml-2">
                  (~$12 USD)
                </span>
                <p className="text-on-surface-variant text-sm mt-2">per session</p>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> 1 group class (morning or afternoon)
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> All equipment included
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Both locations available
                </li>
              </ul>
              <Link
                href="/booking/training?package=drop-in-adult"
                className="btn-primary w-full justify-center"
              >
                Book Now <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>

            {/* Kids Drop-in */}
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                Kids
              </h3>
              <div className="mb-4">
                <span className="font-serif text-4xl lg:text-5xl font-bold text-primary">
                  300 THB
                </span>
                <span className="text-on-surface-variant text-sm ml-2">
                  (~$9 USD)
                </span>
                <p className="text-on-surface-variant text-sm mt-2">per session</p>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> 1 kids group class
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> All equipment included
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Both locations available
                </li>
              </ul>
              <Link
                href="/booking/training?package=drop-in-kids"
                className="btn-primary w-full justify-center"
              >
                Book Now <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Weekly & Monthly Packages */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20 bg-surface-lowest/50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">PACKAGES</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-8">
            Weekly &amp; Monthly Packages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 5-class pack: full row (7 packages = odd count), laid out
                horizontally from sm so the wide card has no empty half. */}
            <GlassCard className="sm:col-span-2">
              <div className="flex flex-col sm:grid sm:grid-cols-2 sm:gap-x-10 sm:items-center">
                <div className="sm:col-start-1 sm:row-start-1">
                  <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                    5 Group Classes Pack
                  </h3>
                  <div className="mb-4">
                    <span className="font-serif text-3xl lg:text-4xl font-bold text-primary">
                      1,600 THB
                    </span>
                    <span className="text-on-surface-variant text-sm ml-2">
                      (~$47 USD)
                    </span>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-on-surface-variant mb-6 sm:mb-0 sm:col-start-2 sm:row-start-1 sm:row-span-2 sm:border-l-2 sm:border-outline-variant sm:pl-10">
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" /> 5 group classes, morning or afternoon
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" /> Use within 2 weeks
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" /> Both locations
                  </li>
                </ul>
                <Link
                  href="/booking/training?package=group-5-class-pack"
                  className="btn-primary w-full justify-center sm:col-start-1 sm:row-start-2"
                >
                  Book 5 Classes <span className="btn-arrow">&rarr;</span>
                </Link>
              </div>
            </GlassCard>

            {/* Weekly 1x/day */}
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                Weekly &mdash; 1x / day
              </h3>
              <div className="mb-4">
                <span className="font-serif text-3xl lg:text-4xl font-bold text-primary">
                  2,000 THB
                </span>
                <span className="text-on-surface-variant text-sm ml-2">
                  (~$59 USD)
                </span>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> 1 session per day, 6 days
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Morning or afternoon
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Both locations
                </li>
              </ul>
              <Link
                href="/booking/training?package=weekly-1x"
                className="btn-primary w-full justify-center"
              >
                Book Weekly <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>

            {/* Weekly 2x/day */}
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                Weekly &mdash; 2x / day
              </h3>
              <div className="mb-4">
                <span className="font-serif text-3xl lg:text-4xl font-bold text-primary">
                  3,000 THB
                </span>
                <span className="text-on-surface-variant text-sm ml-2">
                  (~$89 USD)
                </span>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Morning + afternoon, 6 days
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Maximum training volume
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Both locations
                </li>
              </ul>
              <Link
                href="/booking/training?package=weekly-2x"
                className="btn-primary w-full justify-center"
              >
                Book Weekly <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>

            {/* Monthly 1x/day */}
            <GlassCard className="ring-2 ring-primary">
              <div className="mb-3">
                <span className="badge-underline badge-orange">Most Popular</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                Monthly &mdash; 1x / day
              </h3>
              <div className="mb-4">
                <span className="font-serif text-3xl lg:text-4xl font-bold text-primary">
                  5,500 THB
                </span>
                <span className="text-on-surface-variant text-sm ml-2">
                  (~$163 USD)
                </span>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> 1 session per day, 30 days
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Morning or afternoon
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Both locations
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Best value for regular training
                </li>
              </ul>
              <Link
                href="/booking/training?package=monthly-1x"
                className="btn-primary w-full justify-center"
              >
                Book Monthly <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>

            {/* Monthly 2x/day */}
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                Monthly &mdash; 2x / day
              </h3>
              <div className="mb-4">
                <span className="font-serif text-3xl lg:text-4xl font-bold text-primary">
                  7,000 THB
                </span>
                <span className="text-on-surface-variant text-sm ml-2">
                  (~$207 USD)
                </span>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Morning + afternoon, 30 days
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Maximum monthly volume
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Both locations
                </li>
              </ul>
              <Link
                href="/booking/training?package=monthly-2x"
                className="btn-primary w-full justify-center"
              >
                Book Monthly <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>
          </div>
          <p className="text-center mt-6 text-on-surface-variant text-sm">
            Staying 2 weeks? Ask us about the 2-week rate when you arrive.
          </p>
        </div>
      </section>

      {/* Private Lessons */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">1-ON-1</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-8">
            Private Lessons
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Adult Private */}
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                Adult
              </h3>
              <ul className="space-y-4 text-sm mb-6">
                <li className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <Check size={16} className="text-primary shrink-0 mt-0.5" />
                    <span>1-on-1 private session (60 min)</span>
                  </div>
                  <span className="font-bold text-primary shrink-0">{privateAdultSolo.price!.toLocaleString("en-US")} THB</span>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <Check size={16} className="text-primary shrink-0 mt-0.5" />
                    <span>10-session pack, 1-on-1 (60 min each)</span>
                  </div>
                  <span className="font-bold text-primary shrink-0">{privateAdult10.price!.toLocaleString("en-US")} THB</span>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <Check size={16} className="text-primary shrink-0 mt-0.5" />
                    <span>Small group private session (60 min, 2-3 people, price per person)</span>
                  </div>
                  <span className="font-bold text-primary shrink-0">{privateAdultGroup.price!.toLocaleString("en-US")} THB</span>
                </li>
              </ul>
              <Link
                href="/booking/private?package=private-adult-solo"
                className="btn-primary w-full justify-center"
              >
                Book Private <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>

            {/* Kids Private */}
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                Kids
              </h3>
              <ul className="space-y-4 text-sm mb-6">
                <li className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <Check size={16} className="text-primary shrink-0 mt-0.5" />
                    <span>1-on-1 private session (60 min)</span>
                  </div>
                  <span className="font-bold text-primary shrink-0">{privateKidsSolo.price!.toLocaleString("en-US")} THB</span>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <Check size={16} className="text-primary shrink-0 mt-0.5" />
                    <span>Small group private session (60 min, 3 kids max, price per kid)</span>
                  </div>
                  <span className="font-bold text-primary shrink-0">{privateKidsGroup.price!.toLocaleString("en-US")} THB</span>
                </li>
              </ul>
              <Link
                href="/booking/private?package=private-kids-solo"
                className="btn-primary w-full justify-center"
              >
                Book Private <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>
          </div>
          <p className="text-center mt-6 text-on-surface-variant text-sm">
            Want to learn more about{" "}
            <Link href="/programs/private" className="btn-link">
              private training <span className="btn-arrow">&rarr;</span>
            </Link>
            ?
          </p>
        </div>
      </section>

      {/* Fighter Program */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20 bg-surface-lowest/50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">FIGHTER</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-4">
            Fighter Program
          </h2>
          <p className="text-center text-on-surface-variant text-sm max-w-2xl mx-auto mb-8">
            Monthly 2x/day group training is 7,000 THB. The Fighter Program adds fight prep,
            conditioning, recovery, matchmaking, and lets you keep your full fight purse for 2,500 THB more.
          </p>
          <GlassCard>
            <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
              <div className="flex-1">
                <div className="mb-2">
                  <span className="badge-underline badge-orange">Keep 100% of your fight purse</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-2">
                  Fighter Monthly
                </h3>
                <div className="mb-5">
                  <span className="font-serif text-4xl lg:text-5xl font-bold text-primary">
                    9,500 THB
                  </span>
                  <span className="text-on-surface-variant text-sm ml-2">
                    (~$281 USD) / month
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Two sessions a day, six days a week
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Structured fight-preparation program
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Kettlebell and conditioning 2 to 3 times per week
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Fight organisation and matchmaking
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Weekly stretch / yoga class
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Weekly ice bath recovery
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Corner support on fight night
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Access to both camps (Bo Phut + Plai Laem)
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Full fight purse, no camp commission
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3 shrink-0 w-full lg:w-auto">
                <Link
                  href="/booking/fighter?package=fighter-monthly"
                  className="btn-primary justify-center"
                >
                  Apply Now <span className="btn-arrow">&rarr;</span>
                </Link>
                <Link
                  href="/programs/fighter"
                  className="btn-link text-sm justify-center"
                >
                  Learn more about the program <span className="btn-arrow">&rarr;</span>
                </Link>
              </div>
            </div>
          </GlassCard>

          {/* Value breakdown */}
          <div className="mt-8 bg-surface border-2 border-outline-variant rounded-xl p-6">
            <h3 className="font-serif text-sm font-bold text-on-surface uppercase tracking-widest mb-4 text-center">
              What&apos;s included that you&apos;d pay extra for elsewhere
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-on-surface-variant max-w-2xl mx-auto">
              <li className="flex items-center justify-between gap-3">
                <span>Weekly stretch / yoga class</span>
                <span className="text-primary font-semibold whitespace-nowrap">~500 THB</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Kettlebell and conditioning session</span>
                <span className="text-primary font-semibold whitespace-nowrap">~500 THB</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Ice bath recovery</span>
                <span className="text-primary font-semibold whitespace-nowrap">150 THB</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Fight matchmaking fees</span>
                <span className="text-primary font-semibold whitespace-nowrap">~2,000 THB</span>
              </li>
            </ul>
            <p className="text-center text-xs text-on-surface-variant mt-4">
              Plus the fight purse most camps keep 30 to 50% of. At Ratchawat you keep it all.
            </p>
          </div>
        </div>
      </section>

      {/* Camp Stay Packages */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">PLAI LAEM STAY</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-4">
            Camp Stay Packages
          </h2>
          <p className="text-center text-on-surface-variant text-sm mb-10 max-w-2xl mx-auto">
            Training and on-site accommodation at our Plai Laem camp. Rooms and bungalows available.
            Electricity is included for stays under 1 month. Pick your own check-in and check-out dates.{" "}
            {ELECTRICITY_BILLING_NOTE}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-3">1 Week</h3>
              <div className="mb-1">
                <span className="font-serif text-4xl font-bold text-primary">{fmt(roomNormal.tiers[0].basePrice)} THB</span>
              </div>
              <p className="text-on-surface-variant text-xs mb-4">+{fmt(roomNormal.tiers[0].extraNightRate)} THB per extra night</p>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> 7 nights in a standard room</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Unlimited group training</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Electricity + Wi-Fi included</li>
              </ul>
              <Link href="/booking/camp-stay" className="btn-primary w-full justify-center">
                Book a Room <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>
            <GlassCard className="ring-2 ring-primary">
              <div className="mb-2"><span className="badge-underline badge-orange">Best Value</span></div>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-3">2 Weeks</h3>
              <div className="mb-1">
                <span className="font-serif text-4xl font-bold text-primary">{fmt(roomNormal.tiers[1].basePrice)} THB</span>
              </div>
              <p className="text-on-surface-variant text-xs mb-4">+{fmt(roomNormal.tiers[1].extraNightRate)} THB per extra night</p>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> 14 nights in a standard room</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Unlimited group training</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Electricity + Wi-Fi included</li>
              </ul>
              <Link href="/booking/camp-stay" className="btn-primary w-full justify-center">
                Book a Room <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-3">1 Month - Room</h3>
              <div className="mb-1">
                <span className="font-serif text-4xl font-bold text-primary">{fmt(roomNormal.tiers[2].basePrice)} THB</span>
              </div>
              <p className="text-on-surface-variant text-xs mb-4">+{fmt(roomNormal.tiers[2].extraNightRate)} THB per extra day</p>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> 30 nights in a standard room</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Unlimited group training</li>
                <li className="flex items-center gap-2 opacity-50"><Check size={16} className="shrink-0" aria-hidden="true" /> Electricity charged separately</li>
              </ul>
              <Link href="/booking/camp-stay" className="btn-primary w-full justify-center">
                Book a Room <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>
            <GlassCard>
              <div className="mb-2"><span className="badge-underline badge-orange">Unique - 1 on-site</span></div>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-3">1 Month - Bungalow</h3>
              <div className="mb-1">
                <span className="font-serif text-4xl font-bold text-primary">{fmt(bungalowNormal.tiers[0].basePrice)} THB</span>
              </div>
              <p className="text-on-surface-variant text-xs mb-4">+{fmt(bungalowNormal.tiers[0].extraNightRate)} THB per extra night · 1 month minimum</p>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> 30 nights in the private bungalow</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> King bed, kitchenette, private terrace</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" aria-hidden="true" /> Unlimited group training</li>
                <li className="flex items-center gap-2 opacity-50"><Check size={16} className="shrink-0" aria-hidden="true" /> Electricity charged separately</li>
              </ul>
              <Link href="/booking/camp-stay" className="btn-primary w-full justify-center">
                Book the Bungalow <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>
          </div>
          <p className="text-center mt-8 text-on-surface-variant text-sm">
            Looking for Fighter Program with accommodation? See the{" "}
            <Link href="/accommodation" className="btn-link">full accommodation options <span className="btn-arrow">&rarr;</span></Link>
            {" "}({fmt(roomFighter.tiers[0].basePrice)} THB/month with a room, {fmt(bungalowFighter.tiers[0].basePrice)} THB/month with the bungalow).
          </p>
        </div>
      </section>

      {/* Resident Rates */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">LOCAL RATES</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-8">
            Resident Rate
          </h2>
          <div className="max-w-md mx-auto">
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-4">
                Monthly (1x/day)
              </h3>
              <div className="mb-4">
                <span className="font-serif text-3xl lg:text-4xl font-bold text-primary">
                  3,000 THB
                </span>
                <span className="text-on-surface-variant text-sm ml-2">
                  (~$89 USD)
                </span>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> 1 group session per day
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> 6 days a week (Mon-Sat)
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> Both locations
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" /> For Koh Samui residents
                </li>
              </ul>
              <Link
                href="/contact"
                className="btn-primary w-full justify-center"
              >
                Contact Us <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>
          </div>
          <p className="text-center mt-6 text-on-surface-variant text-sm">
            Proof of residence required. Contact us to activate your resident rate.
          </p>
        </div>
      </section>

      {/* DTV Visa Packages */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20 bg-surface-lowest/50">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">LONG STAY</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-4">
            DTV Visa Training Packages
          </h2>
          <p className="text-on-surface-variant text-sm text-center max-w-2xl mx-auto mb-8">
            Six-month training packages that include the official enrollment letter required for your
            Destination Thailand Visa application. Documents provided within 24 hours of payment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-3">2 sessions/week</h3>
              <div className="mb-4">
                <span className="font-serif text-3xl lg:text-4xl font-bold text-primary">{dtv2x.price!.toLocaleString("en-US")} THB</span>
                <span className="text-on-surface-variant text-sm ml-2">/ 6 months</span>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> 2 group sessions per week</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Both camps (Bo Phut + Plai Laem)</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Bodyweight area access</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Full DTV documents assistance</li>
              </ul>
              <Link href="/visa/dtv" className="btn-primary w-full justify-center">
                Apply <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>

            <GlassCard>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-serif text-lg font-bold text-on-surface uppercase">4 sessions/week</h3>
                <span className="badge-underline badge-orange">Popular</span>
              </div>
              <div className="mb-4">
                <span className="font-serif text-3xl lg:text-4xl font-bold text-primary">{dtv4x.price!.toLocaleString("en-US")} THB</span>
                <span className="text-on-surface-variant text-sm ml-2">/ 6 months</span>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> 4 group sessions per week</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Both camps (Bo Phut + Plai Laem)</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Bodyweight area access</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Full DTV documents assistance</li>
              </ul>
              <Link href="/visa/dtv" className="btn-primary w-full justify-center">
                Apply <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>

            <GlassCard>
              <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-3">Unlimited</h3>
              <div className="mb-4">
                <span className="font-serif text-3xl lg:text-4xl font-bold text-primary">{dtvUnlimited.price!.toLocaleString("en-US")} THB</span>
                <span className="text-on-surface-variant text-sm ml-2">/ 6 months</span>
              </div>
              <ul className="space-y-2 text-sm text-on-surface-variant mb-6">
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Unlimited group training (1-2 sessions/day)</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Both camps (Bo Phut + Plai Laem)</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Bodyweight area access</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Full DTV documents assistance</li>
                <li className="flex items-center gap-2"><Check size={16} className="text-primary shrink-0" /> Fighter Program not included</li>
              </ul>
              <Link href="/visa/dtv" className="btn-primary w-full justify-center">
                Apply <span className="btn-arrow">&rarr;</span>
              </Link>
            </GlassCard>
          </div>
          <p className="text-center mt-6 text-on-surface-variant text-xs max-w-2xl mx-auto">
            {DTV_POLICY_REFUSAL}{" "}
            See <Link href="/visa/dtv" className="text-primary hover:text-primary-dim">the DTV page</Link> for the full process.
          </p>
        </div>
      </section>

      {/* Bodyweight Area */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20 bg-surface-lowest/50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">GYM ACCESS</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-8">
            Bodyweight Area
          </h2>
          <GlassCard>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-on-surface-variant text-sm mb-4 max-w-sm">
                  Open access to our conditioning and bodyweight training area. No Muay Thai class required.
                </p>
                <ul className="space-y-2 text-sm text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" />
                    <span>Drop-in access:</span>
                    <span className="font-bold text-primary">100 THB / day</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-primary shrink-0" />
                    <span>Monthly access:</span>
                    <span className="font-bold text-primary">900 THB / month</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/contact"
                className="btn-primary shrink-0 justify-center"
              >
                Get Access <span className="btn-arrow">&rarr;</span>
              </Link>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">INCLUDED</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-8">
            What&#39;s Included
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {included.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <Check size={20} className="text-primary shrink-0" />
                <span className="text-on-surface text-sm">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-center mt-8 text-on-surface-variant text-sm">
            Looking for{" "}
            <Link href="/accommodation" className="btn-link">
              accommodation near the camps <span className="btn-arrow">&rarr;</span>
            </Link>
            ?
          </p>
          <p className="text-center mt-4 text-on-surface-variant text-xs">
            {GROUP_CLASS_POLICY} {PURCHASE_NO_REFUND_POLICY} Full details in our{" "}
            <Link href="/terms" className="text-primary hover:text-primary-dim font-medium">
              Terms &amp; Conditions
            </Link>
            .
          </p>
        </div>
      </section>

      {/* GEO Citable Passage */}
      <section className="py-12 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-on-surface-variant text-base leading-relaxed text-center">
            Muay Thai training at Chor Ratchawat Gym in Koh Samui, Thailand starts at 400 THB
            (~$12 USD) for an adult drop-in session. Monthly packages run from 5,500 THB (1x/day)
            to 7,000 THB (2x/day). The Fighter Program costs 9,500 THB per month and includes
            2 daily sessions, weekly yoga, weekly ice bath, fight organisation, and corner support.
            Camp Stay packages at Plai Laem combine training and accommodation from 8,000 THB
            per week to 23,000 THB per month for a private bungalow. All training packages cover
            both Bo Phut and Plai Laem locations.
          </p>
        </div>
      </section>

      <CTABanner
        title="Ready to Start Training?"
        description="Book your session and pay securely online"
        buttonText="Book Now"
        href="/booking"
        ghostText="Contact Us"
        ghostHref="/contact"
      />
    </>
  );
}
