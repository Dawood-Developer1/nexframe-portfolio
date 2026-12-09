import { Aperture } from "@/components/launch/Aperture";
import { FeatureBento } from "@/components/launch/FeatureBento";
import { Footer } from "@/components/launch/Footer";
import { Gallery } from "@/components/launch/Gallery";
import { Hero } from "@/components/launch/Hero";
import { Lens3D } from "@/components/launch/Lens3D";
import { LensReveal } from "@/components/launch/LensReveal";
import { Nav } from "@/components/launch/Nav";
import { Playground } from "@/components/launch/playground/Playground";
import { Reserve } from "@/components/launch/Reserve";
import { StackCompare } from "@/components/launch/StackCompare";
import { I18nProvider } from "@/i18n";
import { ScrollTrigger } from "@/lib/gsap";
import { LaunchProvider } from "@/lib/launch-context";
import { useEffect } from "react";

// Copy length changes between locales move pinned sections; re-measure after each switch.
const refreshScroll = () => ScrollTrigger.refresh();

export default function Home() {
  // Pinned sections measure layout; refresh once images and fonts settle.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return (
    <I18nProvider onLocaleApplied={refreshScroll}>
      <LaunchProvider>
        <div className="grain" aria-hidden="true" />
        <Nav />
        <main>
          <Hero />
          <LensReveal />
          <FeatureBento />
          <Aperture />
          <Lens3D />
          <Gallery />
          <Playground />
          <StackCompare />
          <Reserve />
        </main>
        <Footer />
      </LaunchProvider>
    </I18nProvider>
  );
}
