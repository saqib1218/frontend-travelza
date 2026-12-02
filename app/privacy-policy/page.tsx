import Link from "next/link";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Travelza collects, uses, shares and protects the personal information you provide when you use our website and visa assistance services.",
  path: "/privacy-policy",
});

const toc = [
  { id: "who-we-are", num: "01", label: "Who We Are" },
  { id: "information-we-collect", num: "02", label: "Information We Collect" },
  { id: "how-we-use", num: "03", label: "How We Use Your Information" },
  { id: "legal-basis", num: "04", label: "Our Basis for Using It" },
  { id: "sharing", num: "05", label: "Sharing Your Information" },
  { id: "international", num: "06", label: "International Transfers" },
  { id: "retention", num: "07", label: "How Long We Keep It" },
  { id: "security", num: "08", label: "Security" },
  { id: "your-rights", num: "09", label: "Your Rights" },
  { id: "other-travellers", num: "10", label: "Other Travellers and Children" },
  { id: "cookies", num: "11", label: "Cookies and Similar Technologies" },
  { id: "third-party", num: "12", label: "Third-Party Services" },
  { id: "changes", num: "13", label: "Changes to This Policy" },
  { id: "contact", num: "14", label: "Contact Us" },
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

export default function PrivacyPolicyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0b2545]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            Legal
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Privacy
            <br />
            Policy.
          </h1>
          <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-[var(--stats-label)]">
            This Privacy Policy explains what personal information Travelza
            collects when you use our website (the &ldquo;Website&rdquo;) or
            our application assistance services (the &ldquo;Services&rdquo;),
            how we use it, who we share it with, and the choices you have.
          </p>
          <p className="mt-4 text-[11px] text-[var(--stats-label)]">
            Last updated: 2 December 2026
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
                Questions about your data?
              </h3>
              <p className="mt-3 text-[12px] leading-relaxed text-[#0b2545]/70">
                Ask us what we hold about you, or ask us to correct or delete
                it.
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
            <Section id="who-we-are" num="01" title="Who We Are">
              <Body>
                Travelza is an independent, privately-operated visa and travel
                assistance service. We help applicants prepare, check and
                submit their applications. We are not a government agency,
                embassy or consulate.
              </Body>
              <Body>
                Travelza is responsible for the personal information described
                in this policy. If you have any questions about it, please
                contact us using the details in the Contact Us section below.
              </Body>
            </Section>

            <Section
              id="information-we-collect"
              num="02"
              title="Information We Collect"
            >
              <Body>
                We only collect information that you give us, or that is
                needed to provide our Services. This includes:
              </Body>
              <List
                items={[
                  "Application details: your destination, purpose of visit, travel dates and chosen processing option",
                  "Identity and passport details for each traveller: full name, date of birth, nationality, passport number and passport expiry date",
                  "Contact details: email address, phone number, country of residence and home address",
                  "Any other details or documents the relevant authority requires for the destination you choose, which you provide in the form or send to us",
                  "Enquiry details: your name, email address, phone number, the subject of your enquiry and the message you send through our contact form or WhatsApp",
                  "Application records: your Travelza tracking reference, application status, and the notes and messages exchanged with you about your application",
                  "Payment records: the amount, date and reference of any payment you make to us. Our Website forms do not ask for your payment card details",
                  "Technical information: like most websites, our servers may record your IP address, browser type and the date and time of your visit",
                ]}
              />
              <Note>
                Passport and travel details are sensitive. Please only send
                them through our application form or directly to our team, and
                never include them in a general enquiry message.
              </Note>
            </Section>

            <Section id="how-we-use" num="03" title="How We Use Your Information">
              <Body>We use your personal information to:</Body>
              <List
                items={[
                  "Prepare, review and submit your application to the relevant government authority or official application portal",
                  "Contact you about your application, including status updates, requests for missing information and the outcome",
                  "Let you check your application status using your tracking reference",
                  "Respond to your enquiries and provide customer support",
                  "Take and record payments, and handle refunds under our Refund Policy",
                  "Keep our Website and Services secure and prevent fraud or misuse",
                  "Meet our legal, tax and record-keeping obligations",
                ]}
              />
              <Body>
                We do not sell your personal information, and we do not use it
                for advertising by third parties.
              </Body>
            </Section>

            <Section id="legal-basis" num="04" title="Our Basis for Using It">
              <Body>
                Where data protection law requires us to have a legal basis
                for using your personal information, we rely on one or more
                of the following:
              </Body>
              <List
                items={[
                  "Contract: we need the information to provide the Services you have asked for",
                  "Consent: you have chosen to give us the information, for example when you send an enquiry. You can withdraw consent at any time",
                  "Legal obligation: we need to keep certain records to comply with the law",
                  "Legitimate interests: we need the information to run, protect and improve our Services, in a way that does not override your rights",
                ]}
              />
            </Section>

            <Section id="sharing" num="05" title="Sharing Your Information">
              <Body>
                We share your personal information only where it is needed to
                provide our Services or where the law requires it:
              </Body>
              <List
                items={[
                  "Government authorities and official application portals for the destination you are applying to, so that your application can be submitted and processed",
                  "Service providers who help us run our Website and Services, such as website hosting and email delivery providers, who may only use the information to provide those services to us",
                  "Professional advisers, regulators, courts or law enforcement, where we are legally required to do so or need to protect our rights",
                ]}
              />
              <Note>
                Once your application is submitted, the relevant government
                authority handles your information under its own rules and
                privacy policy, which we do not control.
              </Note>
            </Section>

            <Section
              id="international"
              num="06"
              title="International Transfers"
            >
              <Body>
                Our Services involve applications to other countries, so your
                personal information may be sent to and processed in countries
                other than the one you live in. This includes the country you
                are applying to, and the countries where we or our service
                providers operate. Data protection laws in those countries may
                differ from the laws where you live. Where the law requires
                it, we take steps to make sure your information remains
                protected.
              </Body>
            </Section>

            <Section id="retention" num="07" title="How Long We Keep It">
              <Body>
                We keep your personal information only for as long as we need
                it to provide our Services, deal with any questions or
                disputes about your application, and meet our legal and
                record-keeping obligations. When we no longer need it, we
                delete it or make it anonymous.
              </Body>
              <Body>
                You can ask us to delete your information sooner. We will do
                so unless we are required to keep it by law.
              </Body>
            </Section>

            <Section id="security" num="08" title="Security">
              <Body>
                We use reasonable technical and organisational measures to
                protect your personal information against loss, misuse and
                unauthorised access, and we limit access to the people who
                need it to work on your application.
              </Body>
              <Body>
                No website or method of sending information over the internet
                is completely secure, so we cannot guarantee absolute
                security. If you believe your information has been
                compromised, please contact us straight away.
              </Body>
            </Section>

            <Section id="your-rights" num="09" title="Your Rights">
              <Body>
                Depending on where you live, you may have the right to:
              </Body>
              <List
                items={[
                  "Ask for a copy of the personal information we hold about you",
                  "Ask us to correct information that is inaccurate or incomplete",
                  "Ask us to delete your information",
                  "Ask us to restrict or stop using your information in certain cases",
                  "Withdraw your consent where we rely on it",
                  "Complain to the data protection authority in your country",
                ]}
              />
              <Body>
                To use any of these rights, please contact us. We may need to
                confirm your identity before we act on your request. Please
                note that we cannot change or withdraw an application once it
                has been submitted to a government authority.
              </Body>
            </Section>

            <Section
              id="other-travellers"
              num="10"
              title="Other Travellers and Children"
            >
              <Body>
                If you provide information about other people, such as family
                members travelling with you, you confirm that you are
                authorised to do so and that they are aware of this policy.
              </Body>
              <Body>
                Our Website is not intended to be used by children on their
                own. Applications for travellers under 18 must be completed by
                a parent or legal guardian.
              </Body>
            </Section>

            <Section
              id="cookies"
              num="11"
              title="Cookies and Similar Technologies"
            >
              <Body>
                Our Website uses only the technologies it needs in order to
                work. If we introduce analytics, advertising or similar tools
                in future, we will update this policy and, where the law
                requires it, ask for your consent first.
              </Body>
            </Section>

            <Section id="third-party" num="12" title="Third-Party Services">
              <Body>
                Our Website links to third-party services, including WhatsApp
                and official government websites. When you contact us on
                WhatsApp or visit another website, your information is also
                handled by that service under its own privacy policy. We are
                not responsible for the privacy practices of third parties.
              </Body>
            </Section>

            <Section id="changes" num="13" title="Changes to This Policy">
              <Body>
                We may update this Privacy Policy from time to time. Changes
                will be posted on this page with a revised &ldquo;Last
                updated&rdquo; date. If a change significantly affects how we
                use your information, we will take reasonable steps to let
                you know.
              </Body>
            </Section>

            <Section id="contact" num="14" title="Contact Us">
              <Body>
                If you have a question about this policy, or would like to
                use any of your rights, please get in touch through our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#0b2545] underline transition-colors hover:text-[var(--accent)]"
                >
                  contact page
                </Link>
                . Please include your Travelza tracking reference if you have
                one, so we can find your records quickly.
              </Body>
            </Section>
          </div>
        </div>
      </section>
    </div>
  );
}
