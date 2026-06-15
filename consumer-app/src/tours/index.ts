import { driver, type DriveStep } from "driver.js";
import "driver.js/dist/driver.css";
import { useCallback } from "react";
import { useNavigate } from "react-router";
import { useT, type TFunction, type TKey } from "@/i18n";

/**
 * Guided-tour system (driver.js). Tours are declared here and surfaced on
 * the /tours page; the "home" tour also auto-starts on a user's first visit
 * (after the consent modal is accepted). Add a tour by appending to TOURS
 * and tagging targets with `data-tour="..."` — steps whose target is not in
 * the DOM are skipped automatically, so tours degrade gracefully (e.g. tab
 * bar vs drawer navigation).
 */

export type TourId = "home" | "scan" | "kennel";

type TourStep = { target: string; title: TKey; description: TKey };

export const TOURS: Record<TourId, { route: string; name: TKey; desc: TKey; steps: TourStep[] }> = {
  home: {
    route: "/",
    name: "tours.home.name",
    desc: "tours.home.desc",
    steps: [
      { target: "scan-hero", title: "tours.home.s1t", description: "tours.home.s1d" },
      { target: "kennel-progress", title: "tours.home.s2t", description: "tours.home.s2d" },
      { target: "features", title: "tours.home.s3t", description: "tours.home.s3d" },
      { target: "community", title: "tours.home.s4t", description: "tours.home.s4d" },
      { target: "nav-scan", title: "tours.home.s5t", description: "tours.home.s5d" },
    ],
  },
  scan: {
    route: "/scan",
    name: "tours.scan.name",
    desc: "tours.scan.desc",
    steps: [
      { target: "scan-button", title: "tours.scan.s1t", description: "tours.scan.s1d" },
      { target: "scan-gallery", title: "tours.scan.s2t", description: "tours.scan.s2d" },
      { target: "scan-tips", title: "tours.scan.s3t", description: "tours.scan.s3d" },
    ],
  },
  kennel: {
    route: "/kennel",
    name: "tours.kennel.name",
    desc: "tours.kennel.desc",
    steps: [
      { target: "kennel-stats", title: "tours.kennel.s1t", description: "tours.kennel.s1d" },
      { target: "kennel-grid", title: "tours.kennel.s2t", description: "tours.kennel.s2d" },
      { target: "nav-scan", title: "tours.kennel.s3t", description: "tours.kennel.s3d" },
    ],
  },
};

export const tourDoneKey = (id: TourId) => `dogid.tour.${id}`;

/** Builds and runs a tour — only steps whose target exists in the DOM. */
export function runTour(id: TourId, t: TFunction) {
  const tour = TOURS[id];
  const steps: DriveStep[] = tour.steps
    .filter((step) => document.querySelector(`[data-tour="${step.target}"]`))
    .map((step) => ({
      element: `[data-tour="${step.target}"]`,
      popover: {
        title: t(step.title),
        description: t(step.description),
      },
    }));
  if (steps.length === 0) return;

  localStorage.setItem(tourDoneKey(id), "1");
  driver({
    steps,
    showProgress: true,
    overlayOpacity: 0.6,
    stagePadding: 6,
    stageRadius: 14,
    nextBtnText: t("tours.next"),
    prevBtnText: t("tours.prev"),
    doneBtnText: t("tours.finish"),
  }).drive();
}

/** Navigate to the tour's page (if needed), then run it. */
export function useTours() {
  const t = useT();
  const navigate = useNavigate();

  const start = useCallback(
    (id: TourId) => {
      const tour = TOURS[id];
      if (window.location.pathname !== tour.route) {
        navigate(tour.route);
        // Let the page mount + animate in before highlighting elements.
        setTimeout(() => runTour(id, t), 600);
      } else {
        runTour(id, t);
      }
    },
    [navigate, t],
  );

  return { start };
}
