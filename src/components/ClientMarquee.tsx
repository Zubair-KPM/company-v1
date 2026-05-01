const clients = [
  "Hudson Yards Tower",
  "Marina Bay Suites",
  "Olaya Corporate Park",
  "Westminster Retail Plaza",
  "Bangalore Data Hub",
  "Frankfurt Logistics Center",
  "NEOM Wellness Resort",
  "Toronto Healthcare Pavilion",
  "Cape Town Industrial Park",
  "Singapore Innovation Lab",
];

export default function ClientMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
      <div className="mb-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          Trusted on Projects Worldwide
        </span>
      </div>
      <div className="flex w-max animate-marquee gap-12">
        {[...clients, ...clients].map((c, i) => (
          <div key={`${c}-${i}`} className="flex shrink-0 items-center gap-3 text-heading">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-pop/10 text-sm font-bold text-accent-pop">
              ★
            </span>
            <span className="whitespace-nowrap text-sm font-semibold tracking-wide">{c}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
