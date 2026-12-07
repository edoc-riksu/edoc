"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import FlightScene from "../../art/FlightScene";
import FlightScene3D, { webglAvailable } from "../../art/FlightScene3D";
import Button from "../../ui/Button";
import { setSoundEnabled, sfx } from "../../galaxy/audio";
import "./course.css";

const SETTINGS_KEY = "edoc-galaxy-settings";
const DURATION = 7.5; // seconds for the whole journey

/**
 * "Setting course for Python…": a rocket flies toward the planet in 3D (the flat canvas flight if WebGL is missing) while three short captions go by.
 * Esc, Enter or Skip goes straight to the approach screen. Click the scene or press Space for the next caption.
 * The flight always plays: it is the point of the screen. With reduced motion on it only drops the camera shake.
 */
export default function CourseScreen({ planetId, captions, next }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [soft, setSoft] = useState(false); // reduced motion is on: play the flight without the camera shake
  const [ready, setReady] = useState(false);
  const [gl, setGl] = useState(null); // null until we know whether this browser can do WebGL
  const left = useRef(false);

  const go = useCallback(() => {
    if (left.current) return;
    left.current = true;
    router.replace(next);
  }, [router, next]);

  useEffect(() => {
    setGl(webglAvailable());
  }, []);

  // sound follows the galaxy settings; on by default
  useEffect(() => {
    let motion = "full";
    try {
      const s = { sound: true, motion: "full", ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null") || {}) };
      setSoundEnabled(s.sound);
      motion = s.motion;
    } catch {}
    setSoft(motion === "reduced" || !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    setReady(true);
    sfx.launch();
  }, []);

  // the captions and the hand-off run on a timer
  useEffect(() => {
    if (!ready) return undefined;
    const per = (DURATION * 1000) / captions.length;
    const timers = captions.map((_, i) => (i === 0 ? null : setTimeout(() => { sfx.tick(); setStep(i); }, per * i))).filter(Boolean);
    timers.push(setTimeout(go, DURATION * 1000));
    return () => timers.forEach(clearTimeout);
  }, [ready, captions, go]);

  const advance = useCallback(() => {
    if (step >= captions.length - 1) go();
    else {
      sfx.tick();
      setStep((s) => s + 1);
    }
  }, [step, captions.length, go]);

  useEffect(() => {
    const onKey = (ev) => {
      if (ev.key === "Escape" || ev.key === "Enter") go();
      else if (ev.key === " " || ev.key === "ArrowRight") {
        ev.preventDefault();
        advance();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, advance]);

  return (
    <div className={`cs${gl ? " cs--3d" : ""}`}>
      <div className="cs-stage">
        {gl === true && <FlightScene3D duration={DURATION} soft={soft} onPick={advance} onFail={() => setGl(false)} />}
        {gl === false && <FlightScene duration={DURATION} onPick={advance} />}
        <div className="cs-caption" role="status" aria-live="polite">
          <p key={step}>{captions[step]}</p>
        </div>
      </div>
      <ol className="cs-dots" aria-label={`Step ${step + 1} of ${captions.length}`}>
        {captions.map((c, i) => (
          <li key={c} className={i === step ? "is-on" : i < step ? "is-done" : ""} />
        ))}
      </ol>
      <Button variant="secondary" className="cs-skip" onClick={go} aria-label="Skip, to the approach">
        Skip
        <kbd>Esc</kbd>
        <ChevronRight size={16} aria-hidden="true" />
      </Button>
    </div>
  );
}
