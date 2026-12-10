"use client";

import { useEffect, useRef } from "react";
import { createParticleEngine } from "./particle-engine";

/**
 * Hero background: ~262k GPU particles (16k on mobile) settle into the Week 3 CAD part, the
 * hex spacer from `Spacer (1).step`, and are stirred by the cursor through a fluid sim.
 *
 * Fills its positioned parent. The `<canvas>` is created per effect run so every mount gets a
 * fresh WebGL context that is released on unmount (StrictMode's double mount included). When
 * WebGL2 / float render targets are missing nothing is drawn and the host gets
 * `data-state="unsupported"`, so whatever the parent places underneath shows through.
 */
export default function ParticleField({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    const engine = createParticleEngine(canvas, { container: host });
    if (!engine) {
      canvas.remove();
      host.dataset.state = "unsupported";
      return;
    }
    host.dataset.state = "ready";

    return () => {
      engine.dispose();
      canvas.remove();
      delete host.dataset.state;
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={className}
      style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}
    />
  );
}
