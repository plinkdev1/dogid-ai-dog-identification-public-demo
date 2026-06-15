const SCREENS = [
  { src: "/screens/03-home.png", alt: "Home" },
  { src: "/screens/07-scan-result.png", alt: "Scan result" },
  { src: "/screens/09-kennel.png", alt: "Digital kennel" },
  { src: "/screens/13-chat-thread.png", alt: "AI vet chat" },
  { src: "/screens/24-marketplace-featured.png", alt: "Marketplace" },
  { src: "/screens/16-championship.png", alt: "Championship" },
];

export function Showcase() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
          Designed to feel <span className="text-primary">native</span>
        </h2>
        <p className="mt-4 text-lg text-muted">
          Mobile-first, buttery interactions, right-to-left ready — and the same app works
          full-screen on desktop.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {SCREENS.map((screen) => (
          <div
            key={screen.src}
            className="reveal overflow-hidden rounded-3xl border border-black/5 shadow-md transition-transform hover:-translate-y-1.5"
          >
            <img src={screen.src} alt={screen.alt} loading="lazy" className="block w-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
