import Link from "next/link";

const services = [
  {
    num: "01",
    title: "Application consultancy",
    subtitle: "Personal support, from start to submission",
    desc: "Planning tourism, a family visit or a business trip? We prepare, check and submit your application with care.",
    link: { href: "/consultancy", label: "Explore Consultancy" },
  },
  {
    num: "02",
    title: "Document review",
    subtitle: "A careful check before you apply",
    desc: "We review your forms and supporting documents for completeness and consistency, and explain any gaps.",
    link: { href: "/document-review", label: "Explore Document Review" },
  },
];

export default function Services() {
  return (
    <section className="bg-[var(--background)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-24">
        {/* Left intro */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            The right route
          </p>
          <h2 className="mt-4 max-w-sm text-3xl font-bold leading-[1.15] tracking-tight text-[#0b2545] sm:text-4xl">
            One destination.
            <br />
            Personal guidance.
          </h2>
          <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-[var(--muted-text)]">
            We help you understand the requirements and prepare for the
            application process.
          </p>
        </div>

        {/* Right cards */}
        <div className="flex flex-col gap-4 lg:gap-5">
          {services.map((s) => (
            <div
              key={s.num}
              className="group grid gap-4 rounded-xl bg-[var(--card-bg)] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--card-bg-accent)] hover:shadow-lg sm:grid-cols-[1fr_1.4fr] sm:gap-6 sm:p-8"
            >
              <div>
                <span className="text-[11px] font-medium text-[var(--muted-text)]">
                  {s.num}
                </span>
                <h3 className="mt-3 text-xl font-semibold leading-snug text-[#0b2545] sm:text-2xl">
                  {s.title}
                </h3>
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[#0b2545]">
                  {s.subtitle}
                </p>
                <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[var(--muted-text)]">
                  {s.desc}
                </p>
                <Link
                  href={s.link.href}
                  className="group/link mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0b2545] transition-colors hover:text-[var(--accent)]"
                >
                  {s.link.label}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1">&rarr;</span>
                </Link>
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div className="group grid gap-4 rounded-xl bg-[var(--card-bg)] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--card-bg-accent)] hover:shadow-lg sm:grid-cols-[1fr_1.4fr] sm:gap-6 sm:p-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                Let&apos;s talk
              </span>
              <h3 className="mt-3 text-xl font-semibold leading-snug text-[#0b2545] sm:text-2xl">
                Not sure where
                <br />
                to start?
              </h3>
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#0b2545]">
                Start with a conversation
              </p>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[var(--muted-text)]">
                Tell us about your trip. We&apos;ll explain the requirements and
                help you choose the support you need.
              </p>
              <Link
                href="/contact"
                className="group/link mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0b2545] transition-colors hover:text-[var(--accent)]"
              >
                Ask a Consultant
                <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
