"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    q: "Are you a government agency?",
    a: "No. Travelza is a private consultancy, independent of the government. We prepare, check and submit applications; the government makes all decisions.",
  },
  {
    q: "Can you guarantee approval?",
    a: "No. We provide consultancy and application support, not approval. The government assesses each application and makes the final decision.",
  },
  {
    q: "How long does it take?",
    a: "Timing depends on the application type and government processing times. We'll explain the published guidance; a decision date cannot be guaranteed.",
  },
  {
    q: "What does your fee include?",
    a: "Your quote sets out the agreed consultancy, preparation, document checks and submission support. Government and third-party charges are separate unless stated.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:py-24">
        {/* Heading */}
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            Good to know
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-[1.15] tracking-tight text-[#0b2545] sm:text-4xl">
            Questions before you get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-relaxed text-[var(--muted-text)]">
            Straight answers, so you can make an informed decision.
          </p>
          <Link
            href="/contact"
            className="group mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0b2545] transition-colors hover:text-[var(--accent)]"
          >
            Talk a consultant
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </div>

        {/* FAQ grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-5">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <button
                key={f.q}
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="rounded-xl bg-[var(--card-bg)] p-6 text-left transition-colors duration-300 hover:bg-[var(--card-bg-accent)] sm:p-7"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="text-[15px] font-semibold text-[#0b2545]">
                    {f.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-lg leading-none text-[var(--muted-text)]"
                  >
                    {isOpen ? "\u2212" : "+"}
                  </span>
                </span>
                {isOpen && (
                  <span className="mt-3 block max-w-md text-[13px] leading-relaxed text-[var(--muted-text)]">
                    {f.a}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
