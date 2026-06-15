import { useMutation, useQuery } from "@/mock/dataClient";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { useT } from "@/i18n";
import { cn } from "@/lib/utils";

const ROTATE_MS = 4500;

/**
 * Sponsored banner carousel (max 5 slots per placement).
 * Auto-rotates every 4.5s, pauses while the user is pressing/hovering,
 * tracks one impression per banner per session and clicks on tap.
 * Renders nothing when the placement has no active banners.
 */
export function BannerCarousel({ placement }: { placement: "home" | "marketplace" }) {
  const t = useT();
  const me = useQuery(api.profiles.me);
  const banners = useQuery(api.ads.active, { placement });
  const trackClick = useMutation(api.ads.trackClick);
  const trackImpression = useMutation(api.ads.trackImpression);
  const [index, setIndex] = useState(0);
  const paused = useRef(false);

  const count = banners?.length ?? 0;

  // Auto-rotate.
  useEffect(() => {
    if (count < 2) return;
    const timer = setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % count);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [count]);

  // One impression per banner per browser session.
  useEffect(() => {
    const banner = banners?.[index];
    if (!banner) return;
    const key = `dogid.ad.seen.${banner._id}`;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      void trackImpression({ bannerId: banner._id as Id<"adBanners"> });
    }
  }, [banners, index, trackImpression]);

  // Premium perk: zero ads.
  if (me?.profile?.isPremium) return null;
  if (!banners || banners.length === 0) return null;
  const banner = banners[Math.min(index, banners.length - 1)];

  const open = () => {
    void trackClick({ bannerId: banner._id as Id<"adBanners"> });
    if (banner.linkUrl) {
      window.open(banner.linkUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      className="relative h-28 rounded-2xl overflow-hidden select-none"
      onPointerDown={() => (paused.current = true)}
      onPointerUp={() => (paused.current = false)}
      onPointerLeave={() => (paused.current = false)}
      data-tour="ads"
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.button
          key={banner._id}
          type="button"
          onClick={open}
          className="absolute inset-0 w-full text-start"
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -32 }}
          transition={{ duration: 0.35 }}
        >
          <img src={banner.image} alt="" className="h-full w-full object-cover" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent rtl:bg-gradient-to-l" />
          <div className="absolute inset-y-0 start-0 flex flex-col justify-center px-4 max-w-[75%]">
            <p className="text-white font-bold text-[15px] leading-snug">{banner.title}</p>
            {banner.subtitle && (
              <p className="text-white/85 text-xs mt-0.5 line-clamp-2">{banner.subtitle}</p>
            )}
          </div>
          <span className="absolute top-2 end-2 rounded-full bg-black/45 text-white/90 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
            {t("ads.sponsored")} · {banner.advertiser}
          </span>
        </motion.button>
      </AnimatePresence>

      {banners.length > 1 && (
        <div className="absolute bottom-2 end-2.5 flex gap-1.5 z-10">
          {banners.map((b, i) => (
            <button
              key={b._id}
              type="button"
              aria-label={`${i + 1}/${banners.length}`}
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
              }}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-4 bg-white" : "w-1.5 bg-white/50",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
