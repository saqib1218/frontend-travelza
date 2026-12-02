import Link from "next/link";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "The terms and conditions for using Travelza's visa and travel consultancy services.",
  path: "/terms",
});

const toc = [
  { id: "about-us", num: "01", label: "About Us" },
  { id: "our-services", num: "02", label: "Our Services" },
  { id: "eligibility", num: "03", label: "Eligibility and Applicant Responsibility" },
  { id: "fees", num: "04", label: "Fees and Payment" },
  { id: "processing", num: "05", label: "Processing Times" },
  { id: "refunds", num: "06", label: "Refunds" },
  { id: "no-legal-advice", num: "07", label: "No Legal Advice" },
  { id: "liability", num: "08", label: "Limitation of Liability" },
  { id: "intellectual-property", num: "09", label: "Intellectual Property" },
  { id: "website-use", num: "10", label: "Website Use" },
  { id: "third-party", num: "11", label: "Third-Party Links" },
  { id: "changes", num: "12", label: "Changes to These Terms" },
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

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-[var(--card-bg-accent)] px-5 py-4">
      <p className="text-[12px] font-semibold leading-relaxed text-[#0b2545]">
        {children}
      </p>
    </div>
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

export default function TermsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0b2545]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            Legal
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Terms &amp;
            <br />
            Conditions.
          </h1>
          <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-[var(--stats-label)]">
            Please read these Terms &amp; Conditions (&ldquo;Terms&rdquo;) carefully
            before using the Travelza website (the &ldquo;Website&rdquo;) or our
            application assistance services (the &ldquo;Services&rdquo;). By using
            our Website or Services, you agree to be bound by these Terms.
          </p>
          <p className="mt-4 text-[11px] text-[var(--stats-label)]">
            Last updated: 28 November 2026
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
                Questions about these terms?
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
            <Section id="about-us" num="01" title="About Us">
              <Body>
                Travelza is an independent, privately-operated travel
                assistance service. We are not a government agency, embassy,
                consulate, or law firm, and we are not affiliated with,
                endorsed by, or acting on behalf of the UK government or any
                government department. We assist applicants in completing and
                submitting UK Electronic Travel Authorisation (ETA)
                applications correctly. All final decisions regarding travel
                authorisation are made solely by the relevant government
                authority.
              </Body>
              <Note>
                You may apply for a UK ETA directly through the official UK
                government website without using our Services. Our fee is
                charged for our review, guidance, and assistance, and is
                separate from any government application fee.
              </Note>
            </Section>

            <Section id="our-services" num="02" title="Our Services">
              <Body>Our Services include:</Body>
              <List
                items={[
                  "Providing a guided, simplified application form",
                  "Reviewing your submitted information for accuracy and completeness before submission",
                  "Submitting your application to the relevant government portal on your behalf",
                  "Providing status updates and customer support throughout the process",
                  "Assisting with corrections in the event of errors",
                ]}
              />
              <Note>
                We do not guarantee approval of any application. Approval,
                rejection, or any conditions attached to a travel
                authorisation are determined solely by the relevant
                government authority, in accordance with its own criteria
                and procedures.
              </Note>
            </Section>

            <Section
              id="eligibility"
              num="03"
              title="Eligibility and Applicant Responsibility"
            >
              <Body>By using our Services, you confirm that:</Body>
              <List
                items={[
                  "You are legally authorised to provide the personal information submitted, including on behalf of any additional travellers (e.g. family members or minors) included in your application",
                  "All information you provide is true, accurate, and complete to the best of your knowledge",
                  "You understand that providing false or misleading information may result in rejection of your application, refusal of entry, or other legal consequences",
                ]}
              />
              <Body>
                You are solely responsible for the accuracy of the
                information you submit. While our specialists review
                applications for completeness and consistency, we are not
                liable for consequences arising from inaccurate or false
                information provided by you.
              </Body>
            </Section>

            <Section id="fees" num="04" title="Fees and Payment">
              <List
                items={[
                  "Our service fee is charged separately from any government ETA fee, where applicable",
                  "Fees are disclosed clearly before you complete your application and payment",
                  "Payment must be completed in full before we submit your application to the relevant authority",
                  "All fees are quoted in the currency displayed at checkout unless otherwise stated",
                ]}
              />
            </Section>

            <Section id="processing" num="05" title="Processing Times">
              <Body>
                Processing and approval times are estimates only and are
                determined by the relevant government authority, not by us.
                While many applications are processed quickly, we do not
                guarantee any specific processing time, and we are not
                responsible for delays caused by the government authority,
                incomplete information, high application volumes, or
                circumstances beyond our control.
              </Body>
            </Section>

            <Section id="refunds" num="06" title="Refunds">
              <Body>
                Refunds are handled in accordance with our Refund Policy.
                Please review that policy for full details on eligibility
                and the refund process.
              </Body>
            </Section>

            <Section id="no-legal-advice" num="07" title="No Legal Advice">
              <Body>
                We are not a law firm, immigration lawyer, or registered
                migration agent (except where explicitly stated and licensed
                to provide such services). Nothing on our Website or
                provided as part of our Services constitutes legal or
                immigration advice. If you require legal advice regarding
                your immigration status, eligibility, or individual
                circumstances, we recommend consulting a qualified
                immigration lawyer or the relevant government authority.
              </Body>
            </Section>

            <Section id="liability" num="08" title="Limitation of Liability">
              <Body>To the maximum extent permitted by law:</Body>
              <List
                items={[
                  "We are not liable for any application refusal, rejection, delay, or denial of entry made by a government authority",
                  "We are not liable for indirect, incidental, or consequential losses, including missed flights, cancelled bookings, or travel disruption resulting from application outcomes or processing times",
                  "Our total liability for any claim arising from use of our Services is limited to the amount of fees you paid to us for the relevant application",
                ]}
              />
            </Section>

            <Section
              id="intellectual-property"
              num="09"
              title="Intellectual Property"
            >
              <Body>
                All content on this Website, including text, graphics,
                logos, and design, is the property of Travelza or its
                licensors and is protected by applicable intellectual
                property laws. You may not copy, reproduce, or distribute
                any part of this Website without our prior written consent.
              </Body>
            </Section>

            <Section id="website-use" num="10" title="Website Use">
              <Body>You agree not to:</Body>
              <List
                items={[
                  "Use the Website for any unlawful purpose",
                  "Submit false, fraudulent, or misleading information",
                  "Attempt to interfere with the security or proper functioning of the Website",
                  "Use automated systems (e.g. bots or scrapers) to access the Website without our permission",
                ]}
              />
            </Section>

            <Section id="third-party" num="11" title="Third-Party Links">
              <Body>
                Our Website may contain links to third-party websites,
                including official government portals, for your convenience.
                We do not control and are not responsible for the content,
                accuracy, or practices of these external websites.
              </Body>
            </Section>

            <Section
              id="changes"
              num="12"
              title="Changes to These Terms"
            >
              <Body>
                We may update these Terms from time to time. Changes will be
                posted on this page with a revised &ldquo;Last updated&rdquo;
                date. Continued use of our Website or Services after changes
                are posted constitutes your acceptance of the updated Terms.
              </Body>
            </Section>
          </div>
        </div>
      </section>
    </div>
  );
}
