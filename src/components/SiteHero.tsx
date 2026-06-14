import { memo } from "react";
import AetherHero from "@/components/ui/aether-hero";

// Stable references so the WebGL context is not re-initialised when App
// re-renders (e.g. on every Lanyard/clock update).
const CLEAR_COLOR: [number, number, number, number] = [0, 0, 0, 1];
// Darkens the top for text contrast, then fades to transparent so the global
// aurora background stays continuous into the rest of the page.
const OVERLAY = "linear-gradient(180deg, #000000aa 0%, #00000044 45%, transparent 100%)";

function SiteHeroInner() {
  return (
    <AetherHero
      title="Hey, I'm PolarX."
      subtitle="I build custom FiveM scripts, Discord bots, and clean web apps. Atlanta-based."
      ctaLabel="Visit the Shop"
      ctaHref="https://polarscripts.tebex.io/"
      secondaryCtaLabel="Join Discord"
      secondaryCtaHref="https://discord.gg/4sCTZ3vrz2"
      align="left"
      maxWidth={1100}
      overlayGradient={OVERLAY}
      clearColor={CLEAR_COLOR}
      renderCanvas={false}
      height="100vh"
      ariaLabel="Animated aurora shader background"
    />
  );
}

// No props → memo guarantees the hero renders once and never re-renders.
export const SiteHero = memo(SiteHeroInner);
