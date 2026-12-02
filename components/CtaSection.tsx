import Link from "next/link";
import waMeUrl from "../lib/whatsapp";

export default function CtaSection() {
  return (
    <section className="bg-[#0b2545]">
      <div className="mx-auto max-w-7xl px-5 py-16 text-center lg:py-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
          Your next chapter starts here
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-[44px]">
          <span className="block">Planning a trip to the UK,</span>
          <span className="mt-2 block sm:mt-3">KSA or Turkey?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[13px] leading-relaxed text-[var(--stats-label)]">
          Start with a conversation, not a stack of paperwork.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/apply"
            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--cta-bg)] px-7 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90 sm:w-auto"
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
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/40 px-7 text-[13px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
          >
            Chat on WhatsApp
            <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
