const items = [
  { value: "2,000+", label: "Clients supported" },
  { value: "8+", label: "Years of experience" },
  { value: "4.9/5", label: "Google review rating" },
];

export default function StatsBanner() {
  return (
    <section className="bg-[var(--card-bg-accent)]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 text-center sm:grid-cols-3 sm:gap-6 sm:py-16 lg:py-20">
        {items.map((s) => (
          <div key={s.label}>
            <p className="text-4xl font-bold tracking-tight text-[#0b2545] sm:text-5xl">
              {s.value}
            </p>
            <p className="mt-2 text-[12px] font-medium text-[#0b2545]">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
