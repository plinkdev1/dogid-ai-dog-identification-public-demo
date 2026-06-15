import {
  Bone,
  CalendarCheck,
  Camera,
  HeartPulse,
  MessageCircleHeart,
  ShoppingBag,
  Stethoscope,
  Trophy,
} from "lucide-react";

const FEATURES = [
  {
    icon: Camera,
    title: "AI breed scanner",
    text: "Point your camera at any dog — calibrated confidence, mixed-breed breakdowns, physical specs, temperament and care tips in seconds.",
  },
  {
    icon: HeartPulse,
    title: "Visual health check",
    text: "Opt-in, privacy-first screening of coat, eyes and body condition. Informational and gentle — never a diagnosis.",
  },
  {
    icon: MessageCircleHeart,
    title: "AI vet chat",
    text: "An assistant that knows your dogs, triages emergencies first and answers in your language — 17 supported.",
  },
  {
    icon: Bone,
    title: "Digital kennel",
    text: "Every scan grows your collection book: rarity stars, scan counts and progress against the whole breed library.",
  },
  {
    icon: CalendarCheck,
    title: "Care & weight tracking",
    text: "Dog profiles, weigh-ins with charts vs breed-ideal ranges, and health/grooming/food/exercise reminders.",
  },
  {
    icon: ShoppingBag,
    title: "Pet-services marketplace",
    text: "Vets, groomers, trainers, stores, insurers and more — book services, chat directly with providers, get directions.",
  },
  {
    icon: Trophy,
    title: "Monthly championship",
    text: "Enter your dog, vote for favourites, win real prizes — with AI-screened entries and a public jury for fairness.",
  },
  {
    icon: Stethoscope,
    title: "Vet & SOS",
    text: "Saved emergency contacts, one-tap call, and a smart hand-off to the AI assistant when you're not sure it's urgent.",
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal mx-auto mb-14 max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
          Everything a dog person needs.
          <span className="text-primary"> One app.</span>
        </h2>
        <p className="mt-4 text-lg text-muted">
          From "what breed is that?" to bookings, care routines and community — wired to one
          realtime backend.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="reveal rounded-card border border-black/5 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
          >
            <div className="mb-4 inline-flex rounded-2xl bg-primary-soft p-3">
              <feature.icon className="h-6 w-6 text-primary-strong" />
            </div>
            <h3 className="text-[17px] font-bold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
