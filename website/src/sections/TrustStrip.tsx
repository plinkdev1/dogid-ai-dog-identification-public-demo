const STATS = [
  { value: "300+", label: "breeds in the library" },
  { value: "17", label: "languages, RTL included" },
  { value: "4", label: "business types in the marketplace" },
  { value: "100%", label: "realtime — one shared backend" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-black/5 bg-canvas">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="reveal text-center">
            <p className="text-3xl font-extrabold tracking-tight text-primary-strong">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
