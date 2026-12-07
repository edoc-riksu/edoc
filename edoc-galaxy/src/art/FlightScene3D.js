"use client";

import { useEffect, useRef } from "react";

/**
 * The 3D "Setting course" flight. Loads three.js only when it is needed, paints into a canvas that fills its parent,
 * and reports `onFail` if WebGL (or the scene) is not available so the caller can fall back to the flat flight.
 * It always plays; `soft` (reduced motion is on) only turns the camera shake off.
 */
export default function FlightScene3D({ className = "", soft = false, duration = 7.5, onPick, onFail }) {
  const ref = useRef(null);
  const live = useRef({ onFail });
  live.current = { onFail };

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    let flight = null;
    let gone = false;
    import("./flight3d")
      .then(({ createFlight3D }) => {
        if (gone) return;
        flight = createFlight3D(canvas, { duration, soft });
      })
      .catch(() => live.current.onFail?.());
    return () => {
      gone = true;
      flight?.dispose();
    };
  }, [duration, soft]);

  return (
    <div className={`fs3d ${className}`.trim()} onClick={onPick} role="img" aria-label="A rocket flying toward the planet, past a field of rocks">
      <canvas ref={ref} />
    </div>
  );
}

/** True when this browser can make a WebGL context. */
export function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
