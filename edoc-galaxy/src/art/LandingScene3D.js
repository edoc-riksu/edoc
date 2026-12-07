"use client";

import { useEffect, useRef } from "react";

/**
 * The 3D descent and touchdown. Loads three.js only when it is needed and paints into a canvas that fills its parent.
 * severity: 0 smooth, 1 rough, 2 crash. `touchdown` is when the ship meets the ground, as a share of `duration`.
 * `soft` (reduced motion is on) keeps the descent but drops shaking and flashes. `progress` (0..1) holds one moment, for review.
 * `onReady` fires after the first frame (that is the scene's time zero); `onFail` if the scene cannot be built, so the
 * caller can fall back to the flat landing.
 */
export default function LandingScene3D({ severity = 0, duration = 9, touchdown = 0.8, soft = false, progress, onReady, onFail, onPick, className = "" }) {
  const ref = useRef(null);
  const live = useRef({ onReady, onFail });
  live.current = { onReady, onFail };

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    let landing = null;
    let gone = false;
    import("./landing3d")
      .then(({ createLanding3D }) => {
        if (gone) return;
        landing = createLanding3D(canvas, { severity, duration, touchdown, soft, progress, onReady: () => live.current.onReady?.() });
      })
      .catch((e) => {
        console.error("The 3D landing could not be built:", e);
        live.current.onFail?.();
      });
    return () => {
      gone = true;
      landing?.dispose();
    };
  }, [severity, duration, touchdown, soft, progress]);

  return (
    <div className={`ld3d ${className}`.trim()} style={{ position: "absolute", inset: 0 }} onClick={onPick} role="img" aria-label="Your ship descends through the atmosphere and lands on the planet">
      <canvas ref={ref} style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
}
