import { generatePageMeta } from "@/lib/seo/meta";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { organizationSchema } from "@/components/seo/SchemaOrg";
import Link from "next/link";
import {
  ADDITIONAL_TERMS,
  TERMS_INTRO,
  TERMS_SECTIONS,
  TERMS_SUBTITLE,
  TERMS_TITLE,
  type TermsBlock,
} from "@/content/terms";

export const metadata = generatePageMeta({
  title: "Terms & Conditions | Ratchawat Muay Thai Koh Samui",
  description:
    "Terms and conditions of Chor Ratchawat Muay Thai, Koh Samui: 7% VAT, accommodation, private and group training, memberships, fighter program, gym rules.",
  path: "/terms",
});

// Keep in sync with TERMS_VERSION (src/content/policies.ts).
const LAST_UPDATED = "11 December 2026";

function Block({ block }: { block: TermsBlock }) {
  if (block.kind === "subheading") {
    return (
      <h3 className="font-serif text-base sm:text-lg font-bold text-on-surface uppercase pt-2">
        {block.text}
      </h3>
    );
  }
  if (block.kind === "list") {
    return (
      <ul className="list-disc pl-6 space-y-2 marker:text-primary">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p>{block.text}</p>;
}

export default function TermsPage() {
  return (
    <>
      <JsonLd data={[organizationSchema()]} />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Terms", href: "/terms" }]}
      />

      <section className="py-12 sm:py-16 px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-on-surface">
            {TERMS_TITLE}
          </h1>
          <p className="mt-2 text-on-surface font-medium text-base sm:text-lg">
            {TERMS_SUBTITLE}
          </p>
          <p className="mt-4 text-on-surface-variant text-base">
            Last updated: {LAST_UPDATED}
          </p>

          <div className="mt-8 space-y-8 text-on-surface-variant text-base sm:text-lg leading-relaxed">
            <p>{TERMS_INTRO}</p>

            {[...TERMS_SECTIONS, ADDITIONAL_TERMS].map((section) => (
              <div
                key={section.heading}
                className={`space-y-3 ${
                  section === ADDITIONAL_TERMS
                    ? "pt-6 border-t-2 border-outline-variant"
                    : ""
                }`}
              >
                <h2 className="font-serif text-lg sm:text-xl font-bold text-on-surface uppercase">
                  {section.heading}
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={`${section.heading}-${i}`} block={block} />
                ))}
              </div>
            ))}

            <div className="pt-6 border-t-2 border-outline-variant space-y-3 text-base">
              <h2 className="font-serif text-lg font-bold text-on-surface uppercase">
                Company details
              </h2>
              <p>
                Chor.Ratchawat Muay Thai is operated by{" "}
                <strong className="text-on-surface">
                  CHOR:RATCHAWAT CO., LTD
                </strong>
                , a company registered in Thailand (registered office: 20, 33
                Moo 5, Soi Plai Laem 13, Tambon Bo Put, Koh Samui, Surat
                Thani 84320, Thailand).
              </p>
              <p>
                Questions about these terms? Reach out via the{" "}
                <Link
                  href="/contact"
                  className="text-primary hover:text-primary-dim transition-colors font-medium"
                >
                  contact page
                </Link>
                , WhatsApp at +66 63 080 2876, or email{" "}
                <a
                  href="mailto:chor.ratchawat@gmail.com"
                  className="text-primary hover:text-primary-dim transition-colors font-medium"
                >
                  chor.ratchawat@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
