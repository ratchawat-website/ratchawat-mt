import { VAT_PRICE_NOTE } from "@/lib/booking/vat";
import { generatePageMeta } from "@/lib/seo/meta";
import HeroSection from "@/components/ui/HeroSection";
import GlassCard from "@/components/ui/GlassCard";
import CTABanner from "@/components/ui/CTABanner";
import TeamCircularGallery from "@/components/sections/TeamCircularGallery";
import {
  featuredHomepageReviews,
  OVERALL_RATING,
  TOTAL_REVIEWS,
  TOTAL_REVIEWS_DISPLAY,
  CAMP_LABELS,
  reviewDisplayDate,
} from "@/content/reviews";
import { trainers as allTrainers } from "@/content/trainers";
import JsonLd from "@/components/seo/JsonLd";
import {
  organizationSchema,
  websiteSchema,
  aggregateRatingSchema,
} from "@/components/seo/SchemaOrg";
import {
  Star,
  MapPin,
  Users,
  FileCheck,
  DollarSign,
  Quote,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = generatePageMeta({
  title: "Muay Thai Koh Samui | Chor Ratchawat - Bo Phut & Plai Laem",
  description:
    "Train Muay Thai at Chor Ratchawat Gym in Koh Samui. Two locations in Bo Phut & Plai Laem. Group, private & kids classes. Book online today.",
  path: "/",
});

const features = [
  {
    icon: Star,
    title: `Rated ${OVERALL_RATING.toFixed(1)}/5`,
    description: `${TOTAL_REVIEWS_DISPLAY} verified Google reviews across both camps. Bo Phut and Plai Laem both hold a perfect 5-star rating.`,
  },
  {
    icon: MapPin,
    title: "Two Locations",
    description:
      "Train at Bo Phut or Plai Laem. Both camps have a ring, bags, pads, and experienced Thai trainers.",
  },
  {
    icon: Users,
    title: "All Levels Welcome",
    description:
      "First class or getting ready for a fight, trainers adapt the session to what you actually need.",
  },
  {
    icon: FileCheck,
    title: "Visa Support",
    description:
      "Staying long-term? We help you get the documents for the Thailand DTV visa, up to 180 days.",
  },
];

const programs = [
  {
    title: "Group Training",
    description:
      "Morning and afternoon sessions with pad work, bag work, clinching, and conditioning.",
    href: "/programs/group-adults",
  },
  {
    title: "Private Lessons",
    description:
      "One-on-one sessions with our trainers, built around your goals and your level.",
    href: "/programs/private",
  },
  {
    title: "Kids Program",
    description:
      "Group classes for kids 8-13 (private from age 3). Technique, fitness, and respect of the sport.",
    href: "/programs/group-kids",
  },
  {
    title: "Fighter Program",
    description:
      "Serious prep for fighters competing in Thailand, amateur or pro. You keep your full purse.",
    href: "/programs/fighter",
  },
];

const camps = [
  {
    name: "Bo Phut",
    description:
      "Our original street gym near Fisherman's Village. Small, busy with locals, and noisy in the good way. This is where Ratchawat started.",
    href: "/camps/bo-phut",
    image: "/images/camp-bophut/camp-view.jpeg",
    imageAlt: "Ratchawat Bo Phut camp, street gym near Fisherman's Village",
  },
  {
    name: "Plai Laem",
    description:
      "Larger gym near Big Buddha, with a dedicated bodyweight and conditioning zone. More floor space, more equipment, same trainers.",
    href: "/camps/plai-laem",
    image: "/images/camp-plai-laem/camp-view.jpg",
    imageAlt: "Ratchawat Plai Laem camp, larger training facility near Big Buddha",
  },
];

const testimonials = featuredHomepageReviews;

const trainers = allTrainers.map((t) => ({
  name: t.name,
  role: t.role,
  image: t.image,
  alt: t.imageAlt,
  pos: t.pos,
}));

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          websiteSchema(),
          aggregateRatingSchema({
            ratingValue: OVERALL_RATING,
            reviewCount: TOTAL_REVIEWS,
            bestRating: 5,
            worstRating: 1,
          }),
        ]}
      />

      <HeroSection
        kicker="Koh Samui, Thailand"
        title="RATCHAWAT"
        titleLine2="MUAY THAI"
        outlineLine2
        subtitle="Muay Thai in Koh Samui. Two camps. Every level."
        ctaText="Start Training"
        ctaHref="/booking"
        ghostText="View Pricing"
        ghostHref="/pricing"
        established="Since 2020"
        imageSrc="/images/home/hero-trainers.webp"
        imageAlt="Ratchawat Muay Thai trainers and fighters team photo at Koh Samui camp"
      />

      {/* Why Train at Ratchawat */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">Why Ratchawat</span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-on-surface text-center mb-12">
            Why Train at Ratchawat
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <GlassCard key={feature.title} number={String(i + 1).padStart(2, "0")}>
                <feature.icon
                  className="w-7 h-7 text-primary mb-4"
                  strokeWidth={2}
                />
                <h3 className="font-serif text-lg font-bold text-on-surface uppercase mb-2">
                  {feature.title}
                </h3>
                <p className="text-on-surface-variant text-xs leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Our Two Camps */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20 bg-surface-lowest/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-on-surface text-center mb-12">
            Our Two Camps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {camps.map((camp) => (
              <Link key={camp.name} href={camp.href} className="group">
                <GlassCard>
                  <div className="relative aspect-video rounded-card overflow-hidden mb-6">
                    <Image
                      src={camp.image}
                      alt={camp.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-on-surface uppercase mb-3 group-hover:text-primary transition-colors">
                    {camp.name}
                  </h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                    {camp.description}
                  </p>
                  <span className="btn-link">
                    Explore {camp.name} <span className="btn-arrow">&rarr;</span>
                  </span>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-on-surface text-center mb-12">
            Training Programs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {programs.map((program, i) => (
              <Link key={program.title} href={program.href} className="group">
                <GlassCard number={String(i + 1).padStart(2, "0")}>
                  <h3 className="font-serif text-xl font-bold text-on-surface uppercase mb-2 group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-on-surface-variant text-xs leading-relaxed">
                    {program.description}
                  </p>
                </GlassCard>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/programs" className="btn-link">
              View all programs <span className="btn-arrow">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20 bg-surface-lowest/50">
        <div className="max-w-4xl mx-auto">
          <GlassCard>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-3">
                <DollarSign className="w-8 h-8 text-primary shrink-0" strokeWidth={1.5} />
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-on-surface">
                    Training Prices
                  </h2>
                  <p className="text-on-surface-variant text-sm mt-1">
                    Drop-in, weekly, monthly. {VAT_PRICE_NOTE}
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
                <div className="text-center">
                  <span className="font-serif text-3xl font-bold text-primary">
                    400 THB
                  </span>
                  <p className="text-on-surface-variant text-xs mt-1">
                    Drop-in (~$12 USD)
                  </p>
                </div>
                <div className="text-center">
                  <span className="font-serif text-3xl font-bold text-primary">
                    5,500 THB
                  </span>
                  <p className="text-on-surface-variant text-xs mt-1">
                    Monthly (~$167 USD)
                  </p>
                </div>
              </div>
              <Link href="/pricing" className="btn-primary shrink-0">
                View All Prices <span className="btn-arrow">&rarr;</span>
              </Link>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* What Our Students Say */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-on-surface text-center mb-4">
            What Our Students Say
          </h2>
          <p className="text-on-surface-variant text-center mb-12">
            {OVERALL_RATING.toFixed(1)}/5 stars from {TOTAL_REVIEWS_DISPLAY} Google reviews
          </p>
          <div
            className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth -mx-6 sm:-mx-10 px-6 sm:px-10 md:mx-0 md:px-0 pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="region"
            aria-label="Student reviews carousel"
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="snap-center shrink-0 w-[85%] sm:w-[60%] md:w-auto md:shrink"
              >
                <GlassCard className="h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="text-primary fill-primary"
                        />
                      ))}
                    </div>
                    <span className="badge-underline badge-neutral text-[10px]">
                      {CAMP_LABELS[testimonial.camp]}
                    </span>
                  </div>
                  <Quote
                    size={20}
                    className="text-primary/30 mb-2"
                    strokeWidth={1.5}
                  />
                  <p className="text-[#ccc] text-sm leading-relaxed italic mb-4">
                    {testimonial.text}
                  </p>
                  <div className="border-t border-outline-variant pt-4 flex items-center justify-between">
                    <div>
                      <p className="font-serif text-[13px] font-bold text-on-surface flex items-center gap-2">
                        {testimonial.author}
                        {testimonial.flag && (
                          <span
                            aria-label={`${testimonial.language.toUpperCase()} review`}
                            className="text-sm"
                          >
                            {testimonial.flag}
                          </span>
                        )}
                      </p>
                      <p className="text-[#666] text-[10px]">
                        {reviewDisplayDate(testimonial)}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
          <p className="md:hidden text-center text-on-surface-variant text-[11px] mt-3 uppercase tracking-[0.18em]">
            Swipe to see more &rarr;
          </p>
          <div className="text-center mt-8">
            <Link href="/reviews" className="btn-link">
              Read more reviews <span className="btn-arrow">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16 sm:py-20 bg-surface-lowest/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 mb-2 sm:mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-[0.19em] text-primary font-semibold">
              THE TEAM
            </span>
            <span className="w-8 h-[2px] bg-primary" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-on-surface text-center">
            Meet the Team
          </h2>
        </div>
        <TeamCircularGallery trainers={trainers} />
        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 text-center mt-10">
          <Link href="/team" className="btn-link">
            Meet the full team <span className="btn-arrow">&rarr;</span>
          </Link>
        </div>
      </section>

      {/* GEO Citable Passage */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed text-center">
            Chor Ratchawat Muay Thai Gym is a training camp in Koh Samui,
            Thailand, with two locations in{" "}
            <Link
              href="/camps/bo-phut"
              className="text-primary hover:text-primary-dim transition-colors"
            >
              Bo Phut
            </Link>{" "}
            and{" "}
            <Link
              href="/camps/plai-laem"
              className="text-primary hover:text-primary-dim transition-colors"
            >
              Plai Laem
            </Link>
            . The gym offers{" "}
            <Link
              href="/programs/group-adults"
              className="text-primary hover:text-primary-dim transition-colors"
            >
              group classes
            </Link>
            ,{" "}
            <Link
              href="/programs/private"
              className="text-primary hover:text-primary-dim transition-colors"
            >
              private 1-on-1 lessons
            </Link>
            ,{" "}
            <Link
              href="/programs/group-kids"
              className="text-primary hover:text-primary-dim transition-colors"
            >
              kids programs
            </Link>
            , and a competitive{" "}
            <Link
              href="/programs/fighter"
              className="text-primary hover:text-primary-dim transition-colors"
            >
              fighter program
            </Link>
            . Open 6 days a week from 7 AM to 8 PM. Drop-in sessions start at
            400 THB.
          </p>
        </div>
      </section>

      <CTABanner
        title="Book Your First Session"
        description="Train at Ratchawat Koh Samui. Pick a date, we see you on the mat."
        buttonText="Book Now"
        href="/booking"
        ghostText="View Pricing"
        ghostHref="/pricing"
      />
    </>
  );
}
