import { motion } from "framer-motion";
import { BRANDING } from "@/lib/branding";

/**
 * Branded splash — shown on app boot while auth resolves (with a minimum
 * display time so it never flashes). Sits on the primary brand color; the
 * mark, name and tagline all come from branding.config.mjs.
 */
export function SplashScreen() {
  return (
    <div className="relative flex-1 bg-primary flex flex-col items-center justify-center overflow-hidden">
      {/* decorative oversized mark */}
      <img
        src={BRANDING.assets.mark}
        alt=""
        aria-hidden
        className="absolute -end-16 -bottom-16 h-72 w-72 opacity-10 rotate-12 select-none"
      />

      <div className="flex flex-col items-center gap-5 px-8">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 14, stiffness: 180 }}
          className="relative"
        >
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-white/40"
            initial={{ scale: 1, opacity: 0 }}
            animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
          />
          <div className="h-24 w-24 rounded-[1.75rem] bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center">
            <img src={BRANDING.assets.mark} alt="" className="h-14 w-14" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-4xl font-extrabold tracking-tight text-white"
        >
          {BRANDING.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-white/80 text-sm text-center text-balance -mt-2"
        >
          {BRANDING.tagline}
        </motion.p>
      </div>

      {/* loading dots */}
      <div className="absolute bottom-14 flex gap-1.5" aria-label="Loading">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-white/70"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.18 }}
          />
        ))}
      </div>
    </div>
  );
}
