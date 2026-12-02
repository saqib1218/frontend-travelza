import Link from "next/link";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Refund Policy",
  description:
    "When Travelza service fees are refundable and how to request a refund.",
  path: "/refund-policy",
});

const toc = [
  { id: "service-fee", num: "01", label: "Our Service Fee" },
  { id: "eligible", num: "02", label: "When You Are Eligible" },
  { id: "not-eligible", num: "03", label: "When You Are Not Eligible" },
  { id: "request", num: "04", label: "How to Request a Refund" },
  { id: "processing", num: "05", label: "Refund Processing" },
  { id: "government-fees", num: "06", label: "Government Fees" },
  { id: "changes", num: "07", label: "Changes to This Policy" },
];

function Section({
  id,
  num,
  title,
  children,
}: {
  id: string;
  num: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-b border-gray-100 pb-10 last:border-0">
      <p className="text-[11px] font-semibold text-[var(--muted-text)]">{num}</p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0b2545]">
        {title}
      </h2>
      <div className="mt-5 flex flex-col gap-4">{children}</div>
    </section>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] leading-relaxed text-[var(--muted-text)]">
      {children}
    </p>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-[13px] leading-relaxed text-[var(--muted-text)]"
        >
          <span
            aria-hidden="true"
            className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function RefundPolicyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0b2545]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            Legal
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Refund
            <br />
            Policy.
          </h1>
          <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-[var(--stats-label)]">
            This Refund Policy explains when and how you may request a refund
            for services provided by Travelza (&ldquo;we,&rdquo;
            &ldquo;us,&rdquo; &ldquo;our&rdquo;) through our website. By using
            our Services, you agree to the terms outlined below.
          </p>
          <p className="mt-4 text-[11px] text-[var(--stats-label)]">
            Last updated: September 5, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[var(--background)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[260px_1fr] lg:gap-14 lg:py-16">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl bg-[var(--card-bg)] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
                On this page
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className="flex gap-3 text-[13px] font-medium text-[var(--muted-text)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span className="w-5 shrink-0 text-[var(--eyebrow)]">
                        {t.num}
                      </span>
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl bg-[var(--card-bg-accent)] p-6">
              <h3 className="text-[15px] font-bold text-[#0b2545]">
                Questions about refunds?
              </h3>
              <p className="mt-3 text-[12px] leading-relaxed text-[#0b2545]/70">
                Our team is happy to explain anything before you get started.
              </p>
              <Link
                href="/contact"
                className="group mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0b2545] transition-colors hover:text-[var(--accent)]"
              >
                Contact our team
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>
            </div>
          </aside>

          {/* Sections */}
          <div className="flex min-w-0 flex-col gap-10">
            <Section id="service-fee" num="01" title="Our Service Fee">
              <Body>
                Our fee covers the guidance, review, and submission assistance
                we provide for your UK ETA application. This fee is separate
                from any government application fee, where applicable, and is
                charged for the work performed by our team regardless of the
                final outcome of your application.
              </Body>
            </Section>

            <Section id="eligible" num="02" title="When You Are Eligible for a Refund">
              <Body>
                You may be eligible for a full or partial refund if:
              </Body>
              <List
                items={[
                  "We made an error in submitting your application that directly caused a rejection",
                  "Your payment was charged in duplicate or in error",
                  "You cancel your request before your application has been reviewed and submitted to the relevant government authority",
                ]}
              />
            </Section>

            <Section
              id="not-eligible"
              num="03"
              title="When You Are Not Eligible for a Refund"
            >
              <Body>
                Refunds are generally not available in the following
                situations:
              </Body>
              <List
                items={[
                  "Your application was submitted correctly, but was rejected, delayed, or refused by the relevant government authority for reasons outside our control (e.g. eligibility, background checks, or incomplete disclosures by the applicant)",
                  "You provided false, inaccurate, or incomplete information that led to a rejection",
                  "You changed your mind after your application had already been reviewed and submitted",
                  "You no longer intend to travel, but your application was processed correctly",
                  "Delays caused by the government authority\u2019s own processing times",
                ]}
              />
              <Body>
                Because approval decisions are made solely by the relevant
                government authority and not by us, we cannot offer refunds
                based on application outcomes once your application has been
                correctly submitted.
              </Body>
            </Section>

            <Section id="request" num="04" title="How to Request a Refund">
              <Body>
                To request a refund,{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#0b2545] underline transition-colors hover:text-[var(--accent)]"
                >
                  contact us
                </Link>{" "}
                and include:
              </Body>
              <List
                items={[
                  "Your full name and application reference number",
                  "The reason for your refund request",
                  "Any supporting information relevant to your request",
                ]}
              />
            </Section>

            <Section id="processing" num="05" title="Refund Processing">
              <Body>
                Approved refunds will be processed back to your original
                payment method within 5&ndash;10 business days of approval.
                Processing times may vary depending on your bank or payment
                provider.
              </Body>
            </Section>

            <Section id="government-fees" num="06" title="Government Fees">
              <Body>
                If a government application fee was paid separately as part
                of your application, please note that such fees are
                non-refundable by us and are subject to the relevant
                government authority&rsquo;s own refund policy, if any.
              </Body>
            </Section>

            <Section id="changes" num="07" title="Changes to This Policy">
              <Body>
                We may update this Refund Policy from time to time. Changes
                will be posted on this page with a revised &ldquo;Last
                updated&rdquo; date.
              </Body>
            </Section>
          </div>
        </div>
      </section>
    </div>
  );
}
