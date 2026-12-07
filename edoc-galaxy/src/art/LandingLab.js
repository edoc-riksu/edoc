"use client";

import { useEffect, useState } from "react";
import LandingScene from "./LandingScene";
import LandingScene3D from "./LandingScene3D";
import { webglAvailable } from "./FlightScene3D";
import SurfaceScene from "./SurfaceScene";
import SurfaceScene3D from "./SurfaceScene3D";

const NAMES = ["Smooth", "Rough", "Crash"];

/** Review controls for the landing and surface scenes: pick a severity, play the descent or scrub it by hand. */
export default function LandingLab({ sev = 0, at = null }) {
  const [severity, setSeverity] = useState(Math.min(2, Math.max(0, sev)));
  const [at_, setAt] = useState(at); // null = play
  const [run, setRun] = useState(0);
  const [gl, setGl] = useState(null);
  useEffect(() => setGl(webglAvailable()), []);
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <span className="t-label">Landing</span>
        {NAMES.map((n, i) => (
          <button key={n} type="button" className="ui-btn ui-btn--secondary" aria-pressed={severity === i} style={{ opacity: severity === i ? 1 : 0.6 }} onClick={() => { setSeverity(i); setRun((r) => r + 1); }}>
            {n}
          </button>
        ))}
        <button type="button" className="ui-btn ui-btn--secondary" onClick={() => { setAt(null); setRun((r) => r + 1); }}>
          Play again
        </button>
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className="t-small t-muted">Scrub</span>
          <input type="range" min="0" max="1" step="0.005" value={at_ ?? 0} onChange={(e) => setAt(Number(e.target.value))} aria-label="Scrub the landing" />
        </label>
      </div>
      <section aria-label="Landing scene" style={{ height: 0, paddingBottom: "55.8%", position: "relative", borderRadius: 14, overflow: "hidden" }}>
        {gl === true && <LandingScene3D key={`${severity}-${run}`} severity={severity} progress={at_ ?? undefined} onFail={() => setGl(false)} />}
        {gl === false && <LandingScene key={`${severity}-${run}`} severity={severity} progress={at_ ?? undefined} />}
      </section>
      <section aria-label="Surface scene" style={{ height: 0, paddingBottom: "55.8%", position: "relative", borderRadius: 14, overflow: "hidden" }}>
        {gl === true && <SurfaceScene3D key={`s${severity}`} severity={severity} explorerUrl="/art/hangar/models/avatar-male.glb" onFail={() => setGl(false)} />}
        {gl === false && <SurfaceScene severity={severity} />}
      </section>
    </>
  );
}
