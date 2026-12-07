"use client";
import "./space-backdrop.css";

/* Animated deep-space backdrop: star layers, Milky Way band, spiral galaxy,
   { } and </> constellations, comets, a meteor shower, tumbling asteroids and a small ship.
   Purely decorative (aria-hidden). Positions are % of the viewport. */

/* Constellations that draw code symbols, in a 600 × 340 box. */
const LINES = [
  [[70, 30], [46, 54], [46, 130], [22, 160], [46, 190], [46, 266], [70, 290]],
  [[190, 30], [214, 54], [214, 130], [238, 160], [214, 190], [214, 266], [190, 290]],
  [[350, 110], [300, 160], [350, 210]],
  [[390, 236], [430, 84]],
  [[470, 110], [520, 160], [470, 210]],
];
const POINTS = LINES.flat();

const METEORS = [
  { top: 6, left: 72, w: 381, delay: 0, dur: 11.2 },
  { top: 22, left: 46, w: 269, delay: 2.2, dur: 14.4 },
  { top: 3, left: 30, w: 336, delay: 4.1, dur: 12.8 },
  { top: 14, left: 88, w: 448, delay: 5.6, dur: 16 },
  { top: 34, left: 64, w: 224, delay: 1.3, dur: 17.6 },
  { top: 9, left: 55, w: 291, delay: 6.9, dur: 13.6 },
  { top: 28, left: 20, w: 246, delay: 3.4, dur: 19.2 },
  { top: 2, left: 96, w: 403, delay: 8.2, dur: 15.2 },
];

/* tone: which shared token tints the comet (see .gx-space-comet[data-tone]). */
const COMETS = [
  { top: 78, left: -10, angle: -14, len: 300, dur: 46, delay: 0, tone: "teal" },
  { top: 12, left: 110, angle: 196, len: 220, dur: 60, delay: 18, tone: "warm" },
];

const ASTEROIDS = [
  { x: 72, y: 62, s: 75, spin: 40, d: 0 },
  { x: 79, y: 70, s: 40, spin: 26, d: -6 },
  { x: 86, y: 58, s: 26, spin: 18, d: -3 },
  { x: 90, y: 76, s: 57, spin: 34, d: -12 },
  { x: 75, y: 82, s: 31, spin: 22, d: -9 },
  { x: 94, y: 64, s: 22, spin: 16, d: -4 },
];
const ROCK = "M14 2 L26 5 L31 15 L28 26 L17 31 L6 27 L1 16 L5 6 Z";

export default function SpaceBackdrop() {
  return (
    <div className="gx-space" aria-hidden="true">
      <div className="gx-space-stars gx-space-stars--far" />
      <div className="gx-space-stars gx-space-stars--near" />
      <div className="gx-space-milkyway" />
      <div className="gx-space-stars gx-space-stars--mid" />
      <div className="gx-space-twinkle" />

      <div className="gx-space-galaxy">
        <span className="gx-space-galaxy-arms" />
        <span className="gx-space-galaxy-core" />
      </div>

      <svg className="gx-space-constellation" viewBox="0 0 600 340">
        {LINES.map((line, i) => (
          <polyline key={i} points={line.map((p) => p.join(",")).join(" ")} className="gx-space-cline" />
        ))}
        {POINTS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3.2 : 2.3} className="gx-space-cstar"
            style={{ animationDelay: `${(i * 0.37) % 4}s` }} />
        ))}
      </svg>

      {COMETS.map((c, i) => (
        <span key={`c${i}`} className="gx-space-comet" data-tone={c.tone}
          style={{ top: `${c.top}%`, left: `${c.left}%`, transform: `rotate(${c.angle}deg)` }}>
          <i style={{ width: c.len, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }} />
        </span>
      ))}

      {METEORS.map((m, i) => (
        <span key={`m${i}`} className="gx-space-meteor"
          style={{ top: `${m.top}%`, left: `${m.left}%`, width: m.w, animationDuration: `${m.dur}s`, animationDelay: `${m.delay}s` }} />
      ))}

      <div className="gx-space-stars gx-space-stars--dust" />
      <div className="gx-space-stars gx-space-stars--dense" />
      <div className="gx-space-stars gx-space-stars--bright" />

      {ASTEROIDS.map((a, i) => (
        <svg key={`a${i}`} className="gx-space-asteroid" viewBox="0 0 32 32" width={a.s} height={a.s}
          style={{ left: `${a.x}%`, top: `${a.y}%`, animationDuration: `${a.spin}s`, animationDelay: `${a.d}s` }}>
          <path d={ROCK} className="gx-space-rock" />
          <path d={ROCK} className="gx-space-rock-shade" />
          <circle cx="11" cy="12" r="3" className="gx-space-crater" />
          <circle cx="21" cy="20" r="2.2" className="gx-space-crater" />
          <circle cx="18" cy="9" r="1.4" className="gx-space-crater" />
        </svg>
      ))}

      <svg className="gx-space-ship" viewBox="0 0 32 32" width="34" height="34">
        <path d="M16 3c5 4 7 10 6 17l-3 3h-6l-3-3c-1-7 1-13 6-17Z" className="gx-space-ship-hull" />
        <circle cx="16" cy="13" r="3" className="gx-space-ship-window" />
        <path d="M10 20 6 25l5-1M22 20l4 5-5-1" className="gx-space-ship-fins" />
        <path d="M14 24h4l-2 5Z" className="gx-space-ship-flame" />
      </svg>

      <div className="gx-space-vignette" />
    </div>
  );
}
