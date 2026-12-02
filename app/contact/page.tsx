import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import waMeUrl from "../../lib/whatsapp";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Talk to the Travelza team about your UK, Saudi Arabia or Turkey travel plans. Send an enquiry or chat with us on WhatsApp.",
  path: "/contact",
});

const answers = [
  {
    q: "What should I include?",
    a: "Your name, a brief outline of your question and how you'd like us to contact you. Existing clients can add their Travelza reference.",
  },
  {
    q: "Can I track my application status?",
    a: "Yes. Our website has a tracking option — just enter your tracking ID on the Track Application page to see your current status anytime.",
  },
  {
    q: "Is Travelza a government agency?",
    a: "No. We're a private consultancy. We provide personal guidance and application support; government authorities make all decisions.",
  },
];

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0b2545]">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            Contact us
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Let&apos;s start with
            <br />
            a conversation.
          </h1>
          <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-[var(--stats-label)]">
            Questions, plans or a little uncertainty? Tell us what&apos;s on
            your mind. We&apos;re here to listen and help you find a clear next
            step.
          </p>
          <p className="mt-4 text-[12px] font-medium text-[var(--stats-label)]">
            Personal support in Urdu and English.
          </p>
        </div>
      </section>

      {/* Form + side cards */}
      <section className="bg-[var(--background)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.6fr_1fr] lg:gap-12 lg:py-20">
          {/* Enquiry form */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
              Send an enquiry
            </p>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0b2545] sm:text-3xl">
              How can we help?
            </h2>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-[var(--muted-text)]">
              Share a few details and our team can get back to you. Fields
              marked * are required.
            </p>

            <ContactForm />
          </div>

          {/* Side cards */}
          <div className="flex flex-col gap-5">
            <div className="rounded-xl bg-[#0b2545] p-6 sm:p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
                Prefer a chat?
              </p>
              <h3 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-white">
                A friendly hello
                <br />
                is all it takes.
              </h3>
              <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-[var(--stats-label)]">
                Speak with our team on WhatsApp, in Urdu or English.
              </p>
              <a
                href={waMeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-6 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90"
              >
                Chat on WhatsApp
                <span aria-hidden="true">&#8599;</span>
              </a>
            </div>

            <div className="rounded-xl bg-[var(--card-bg)] p-6 sm:p-8">
              <h3 className="text-[15px] font-bold text-[#0b2545]">
                Make time for your questions.
              </h3>
              <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted-text)]">
                Consultations are available by appointment. Use the form to
                tell us what you&apos;d like to discuss and your preferred
                contact method.
              </p>
              <p className="mt-3 text-[12px] font-semibold text-[#0b2545]">
                Personal guidance. A pace that suits you.
              </p>
            </div>

            <div className="rounded-xl bg-[var(--card-bg-accent)] p-6 sm:p-8">
              <h3 className="text-[15px] font-bold text-[#0b2545]">
                Already working with us?
              </h3>
              <p className="mt-3 text-[12px] leading-relaxed text-[#0b2545]/70">
                Include your Travelza reference when you contact us, or check
                your application progress.
              </p>
              <Link
                href="/track-application"
                className="group mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0b2545] transition-colors hover:text-[var(--accent)]"
              >
                Track your application
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Helpful answers */}
      <section className="bg-[var(--card-bg)]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            Before you get in touch
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0b2545] sm:text-3xl">
            A few helpful answers.
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {answers.map((a) => (
              <div key={a.q}>
                <h3 className="text-[14px] font-bold text-[#0b2545]">{a.q}</h3>
                <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-[var(--muted-text)]">
                  {a.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
