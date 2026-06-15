import { Camera, PawPrint, Sparkles } from "lucide-react";

const STEPS = [
  {
    icon: Camera,
    step: "01",
    title: "Snap any dog",
    text: "Camera or gallery — at the park, the shelter, anywhere. Works as a website, an installed app, or a downloaded APK.",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "AI does the rest",
    text: "Breed with confidence scores, mixed-breed breakdowns, size and temperament — plus an optional health screening you control.",
  },
  {
    icon: PawPrint,
    step: "03",
    title: "Care, book, compete",
    text: "Save dogs, track weight, set care reminders, book trusted services nearby, and enter the monthly photo championship.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">How it works</h2>
          <p className="mt-4 text-lg text-muted">Three steps from curious to confident.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <div key={item.step} className="reveal relative rounded-card bg-white p-8 shadow-sm">
              <span className="absolute right-6 top-5 text-4xl font-extrabold text-primary-soft">
                {item.step}
              </span>
              <div className="mb-5 inline-flex rounded-2xl bg-primary p-3.5 text-white shadow-md shadow-primary/30">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
