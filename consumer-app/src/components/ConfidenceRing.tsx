import { motion } from "framer-motion";

/** Animated circular confidence indicator for scan results. */
export function ConfidenceRing({ confidence }: { confidence: number }) {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const percent = Math.round(confidence * 100);
  return (
    <div className="relative h-20 w-20 shrink-0">
      <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90">
        <circle cx="36" cy="36" r={radius} fill="none" strokeWidth="6" className="stroke-muted" />
        <motion.circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          className="stroke-primary"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - confidence) }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-base font-extrabold">{percent}%</span>
      </div>
    </div>
  );
}
