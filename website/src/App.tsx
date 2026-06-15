import { useEffect } from "react";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { TrustStrip } from "./sections/TrustStrip";
import { Features } from "./sections/Features";
import { HowItWorks } from "./sections/HowItWorks";
import { Showcase } from "./sections/Showcase";
import { ForBusiness } from "./sections/ForBusiness";
import { Pricing } from "./sections/Pricing";
import { Ecosystem } from "./sections/Ecosystem";
import { Download } from "./sections/Download";
import { Faq } from "./sections/Faq";
import { CtaBand } from "./sections/CtaBand";
import { Footer } from "./sections/Footer";
import { enableReveals } from "./lib/branding";

export default function App() {
  useEffect(() => enableReveals(), []);
  return (
    <div className="min-h-screen">
      {/* Accessibility: jump straight to content for keyboard/screen-reader users. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Features />
        <HowItWorks />
        <Showcase />
        <ForBusiness />
        <Pricing />
        <Ecosystem />
        <Download />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
