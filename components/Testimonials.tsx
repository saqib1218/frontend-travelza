/*
// Reviews/testimonials section — temporarily disabled (no real reviews yet).
// To re-enable: remove this block comment and uncomment the import/usage in app/page.tsx.
const stars = (
  <span aria-hidden="true" className="text-[14px] tracking-[0.15em] text-[var(--accent)]">
    &#9733;&#9733;&#9733;&#9733;&#9733;
  </span>
);

const sideReviews = [
  {
    quote:
      "\u201cHaving my forms reviewed gave me peace of mind. The team explained everything clearly in Urdu.\u201d",
    name: "Sarah Ahmed",
    meta: "Document review \u00b7 Tourism",
  },
  {
    quote:
      "\u201cI wasn't sure which route applied to my passport. A quick conversation helped me understand my next step.\u201d",
    name: "James Carter",
    meta: "Travel consultancy",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#0b2545]">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:py-24">
        {/* Heading */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
          Client experiences
        </p>
        <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
          Reassurance at every step.
        </h2>
        <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-[var(--stats-label)]">
          The kind of thoughtful, personal support we aim to provide.
        </p>

        {/* Cards */}
        <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-2 lg:gap-5">
          {/* Featured review */}
          <div className="flex min-h-[280px] flex-col rounded-xl bg-[var(--card-bg-accent)] p-6 sm:p-8">
            {stars}
            <blockquote className="mt-6 max-w-md text-xl font-semibold leading-snug text-[#0b2545] sm:text-2xl">
              &ldquo;The checklist made a complicated process feel manageable. I
              knew what to prepare and why.&rdquo;
            </blockquote>
            <div className="mt-auto pt-10">
              <p className="text-[13px] font-semibold text-[#0b2545]">
                Emily Watson
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--muted-text)]">
                Application support &middot; Family visit
              </p>
            </div>
          </div>

          {/* Side reviews */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:gap-5">
            {sideReviews.map((r) => (
              <div
                key={r.name}
                className="rounded-xl bg-white p-6 sm:p-8"
              >
                {stars}
                <blockquote className="mt-4 max-w-md text-[14px] font-medium leading-relaxed text-[#0b2545]">
                  {r.quote}
                </blockquote>
                <div className="mt-5">
                  <p className="text-[13px] font-semibold text-[#0b2545]">
                    {r.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--muted-text)]">
                    {r.meta}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
