"use client";

import { useEffect, useRef } from "react";

/**
 * The 3D planet surface, the place the landing ends. Loads three.js only when it is needed and paints into a canvas that fills
 * its parent. severity: 0 smooth, 1 rough, 2 crash. `calm` (reduced motion) draws one still frame. `explorerUrl` is the pilot's
 * explorer model. onHover(bool) and onPick() are for the ship; onFail fires if the scene cannot be built, so the caller can
 * fall back to the flat surface.
 */
export default function SurfaceScene3D({ severity = 0, calm = false, explorerUrl = null, onHover, onPick, onReady, onFail, className = "" }) {
  const ref = useRef(null);
  const handle = useRef(null);
  const url = useRef(explorerUrl);
  url.current = explorerUrl;
  const live = useRef({});
  live.current = { onHover, onPick, onReady, onFail };

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    let surface = null;
    let gone = false;
    import("./surface3d")
      .then(({ createSurface3D }) => {
        if (gone) return;
        surface = createSurface3D(canvas, {
          severity,
          calm,
          explorerUrl: url.current,
          onHover: (o) => live.current.onHover?.(o),
          onPick: () => live.current.onPick?.(),
          onReady: () => live.current.onReady?.(),
        });
        handle.current = surface;
      })
      .catch((e) => {
        console.error("The 3D surface could not be built:", e);
        live.current.onFail?.();
      });
    return () => {
      gone = true;
      handle.current = null;
      surface?.dispose();
    };
  }, [severity, calm]);

  // the pilot arrives a moment after the scene does: put them on the ground without rebuilding anything
  useEffect(() => {
    handle.current?.setExplorer(explorerUrl);
  }, [explorerUrl]);

  return (
    <div className={`sf3d ${className}`.trim()} style={{ position: "absolute", inset: 0 }} role="img" aria-label="The planet's surface at dusk, with your ship on the ground">
      <canvas ref={ref} style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
}
