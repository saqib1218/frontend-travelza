import Image from "next/image";
import Link from "next/link";
import waMeUrl from "../../lib/whatsapp";
import aboutImg from "@/app/images/about.svg";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Travelza is a private visa and travel consultancy offering clear, personal guidance for UK, Saudi Arabia and Turkey applications.",
  path: "/about",
});

const values = [
  {
    num: "01",
    title: "Clarity over complexity",
    desc: "We use straightforward language, explain the details and make room for your questions.",
  },
  {
    num: "02",
    title: "Care in the details",
    desc: "We listen closely and take a thoughtful approach, because the little things matter.",
  },
  {
    num: "03",
    title: "Honesty at every step",
    desc: "We're open about our role, our services and what you can expect from us.",
  },
];

const approach = [
  {
    num: "01",
    title: "We listen",
    desc: "Your goals, questions and concerns shape the conversation.",
  },
  {
    num: "02",
    title: "We explain",
    desc: "Clear, practical guidance helps you understand your options.",
  },
  {
    num: "03",
    title: "We stay approachable",
    desc: "A friendly point of contact, with space to ask and understand.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0b2545]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
              About Travelza
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
              Good guidance.
              <br />
              Genuine care.
              <br />
              That&apos;s Travelza.
            </h1>
            <p className="mt-6 max-w-md text-[14px] leading-relaxed text-[var(--stats-label)]">
              We&apos;re a private consultancy with a simple belief: thoughtful
              guidance starts with understanding people.
            </p>
            <p className="mt-5 text-[12px] font-medium text-[var(--stats-label)]">
              Independent company. Personal approach.
            </p>
          </div>

          {/* Image + caption card */}
          <div className="overflow-hidden rounded-xl">
            <Image
              src={aboutImg}
              alt="London, United Kingdom"
              className="w-full object-cover"
              unoptimized
            />
            <div className="bg-[var(--card-bg-accent)] px-6 py-5">
              <p className="text-[14px] font-semibold leading-relaxed text-[#0b2545]">
                A wider perspective.
                <br />
                A more personal connection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-[var(--background)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
              Who we are
            </p>
            <h2 className="mt-4 max-w-sm text-3xl font-bold leading-[1.15] tracking-tight text-[#0b2545] sm:text-4xl">
              A company built
              <br />
              around people.
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <h3 className="text-[17px] font-bold leading-snug text-[#0b2545]">
              Behind every plan is a person.
              <br />
              That&apos;s where we begin.
            </h3>
            <p className="mt-6 text-[13px] leading-relaxed text-[var(--muted-text)]">
              Travelza brings a human approach to consultancy. We take time to
              listen, understand what matters to you and make complex
              information easier to navigate.
            </p>
            <p className="mt-4 text-[13px] leading-relaxed text-[var(--muted-text)]">
              Our focus is on clear conversations, careful attention and a
              relationship built on trust. We want every interaction to feel
              considered, approachable and personal.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[var(--card-bg)]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            What matters to us
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0b2545] sm:text-3xl">
            Our values, in every conversation.
          </h2>
          <p className="mt-4 max-w-lg text-[13px] leading-relaxed text-[var(--muted-text)]">
            The principles we want you to feel, not just read about.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {values.map((v) => (
              <div key={v.num} className="rounded-xl bg-white p-6 sm:p-7">
                <p className="text-[11px] font-semibold text-[var(--muted-text)]">
                  {v.num}
                </p>
                <h3 className="mt-4 text-[15px] font-bold text-[#0b2545]">
                  {v.title}
                </h3>
                <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted-text)]">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-[#0b2545]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
                The Travelza approach
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
                People first.
                <br />
                Always.
              </h2>
            </div>
            <div>
              <p className="max-w-md text-[13px] leading-relaxed text-[var(--stats-label)]">
                A good relationship begins with a real conversation. We take
                the time to understand you before offering guidance.
              </p>
              <p className="mt-6 text-[12px] font-medium text-[var(--stats-label)]">
                Speak comfortably. We offer support in Urdu and English.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {approach.map((a) => (
              <div
                key={a.num}
                className="border-t border-white/15 pt-6"
              >
                <p className="text-[13px] font-semibold text-[var(--accent)]">
                  {a.num}
                </p>
                <h3 className="mt-4 text-[15px] font-bold text-white">
                  {a.title}
                </h3>
                <p className="mt-3 text-[12px] leading-relaxed text-[var(--stats-label)]">
                  {a.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our promise */}
      <section className="bg-[var(--background)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
              Our promise
            </p>
            <h2 className="mt-4 max-w-xs text-3xl font-bold leading-[1.15] tracking-tight text-[#0b2545] sm:text-4xl">
              Clear words.
              <br />
              Considered support.
            </h2>
          </div>
          <div>
            <h3 className="max-w-md text-[17px] font-bold leading-snug text-[#0b2545]">
              To make guidance feel more human, and every conversation more
              useful.
            </h3>
            <p className="mt-6 max-w-md text-[13px] leading-relaxed text-[var(--muted-text)]">
              We aim to earn your trust through the way we communicate, the
              care we take and the respect we show. No unnecessary
              complexity. Just a company that takes your questions
              seriously.
            </p>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-[#0b2545]">
        <div className="mx-auto max-w-7xl px-5 py-14 text-center lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            Let&apos;s get to know each other
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A conversation is a good place to start.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[13px] leading-relaxed text-[var(--stats-label)]">
            Meet Travelza through a friendly, no-pressure conversation.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/apply"
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-6 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90 sm:w-auto"
            >
              Start Application
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
            <a
              href={waMeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/40 px-6 text-[13px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Chat on WhatsApp
              <span aria-hidden="true">&#8599;</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
