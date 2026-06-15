import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, HeartPulse, ScanLine } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { ONBOARDED_KEY } from "@/App";
import { Button } from "@/components/ui/button";
import { useT, type TKey } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { cn } from "@/lib/utils";

const slides: { icon: typeof ScanLine; accent: string; title: TKey; body: TKey }[] = [
  {
    icon: ScanLine,
    accent: "bg-primary-soft text-primary",
    title: "onboarding.slide1Title",
    body: "onboarding.slide1Body",
  },
  {
    icon: BookOpen,
    accent: "bg-amber-soft text-amber-600",
    title: "onboarding.slide2Title",
    body: "onboarding.slide2Body",
  },
  {
    icon: HeartPulse,
    accent: "bg-sky-soft text-sky-600",
    title: "onboarding.slide3Title",
    body: "onboarding.slide3Body",
  },
];

export function OnboardingPage() {
  const t = useT();
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const slide = slides[index];
  const isLast = index === slides.length - 1;

  const finish = () => {
    localStorage.setItem(ONBOARDED_KEY, "1");
    navigate("/auth");
  };

  return (
    <div className="flex h-full flex-col px-6 pt-6 pb-10">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src={BRANDING.assets.icon} alt="" className="h-8 w-8 rounded-lg" />
          <span className="font-extrabold text-lg tracking-tight">{BRANDING.name}</span>
        </div>
        <button
          type="button"
          onClick={finish}
          className="text-sm font-semibold text-muted-foreground press"
        >
          {t("onboarding.skip")}
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center gap-6"
          >
            <div
              className={cn(
                "h-28 w-28 rounded-[2rem] flex items-center justify-center",
                slide.accent,
              )}
            >
              <slide.icon className="h-14 w-14" strokeWidth={1.8} />
            </div>
            <h1 className="text-[28px] font-extrabold leading-tight text-balance">
              {t(slide.title)}
            </h1>
            <p className="text-muted-foreground text-[15px] max-w-[30ch] text-pretty">
              {t(slide.body)}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="space-y-6">
        <div className="flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all",
                i === index ? "w-6 bg-primary" : "w-2 bg-border",
              )}
            />
          ))}
        </div>
        <Button
          size="lg"
          className="w-full"
          onClick={() => (isLast ? finish() : setIndex(index + 1))}
        >
          {isLast ? t("onboarding.getStarted") : t("onboarding.continue")}
        </Button>
      </div>
    </div>
  );
}
