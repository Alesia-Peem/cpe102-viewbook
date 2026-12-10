"use client";

import dynamic from "next/dynamic";

// three.js is only downloaded in the browser, after the page is already readable.
const ParticleField = dynamic(() => import("@/components/hero/particle-field"), { ssr: false });

export function HeroCanvas() {
  return <ParticleField className="hero-canvas" />;
}
