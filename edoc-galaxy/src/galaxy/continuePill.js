/**
 * The galaxy map's "Continue" pill, from the pilot's real progress.
 *
 * `modules` is `stats.modules` from `GET /api/auth/stats`: every module with how many of its encounters the pilot has solved
 * (`{ slug, planetId, title, solved, total, complete }`, planets in order and each planet's modules in play order). The pill flies
 * to the first planet, so it names that planet's modules. Pure: no fetching, no state.
 *
 *   a pilot with no progress     "Start · Python Basics · Encounter 1 of 10"
 *   part way through a module    "Continue · Loops · Encounter 3 of 10"
 *   every module cleared         "Replay · Python Basics · All modules cleared"
 *   no data (signed out, offline, nothing seeded): null, and the map shows no pill rather than a made-up one
 */
export function continuePill(modules, planetId = "python") {
  const list = Array.isArray(modules) ? modules.filter((m) => m && m.planetId === planetId && Number(m.total) > 0) : [];
  if (list.length === 0) return null;
  const started = list.some((m) => Number(m.solved) > 0);
  const next = list.find((m) => !m.complete && Number(m.solved) < Number(m.total));
  if (!next) return { key: "Replay", value: String(list[0].title || ""), meta: "All modules cleared" };
  const solved = Math.max(0, Math.round(Number(next.solved) || 0));
  return {
    key: started ? "Continue" : "Start",
    value: String(next.title || ""),
    meta: `Encounter ${solved + 1} of ${Math.round(Number(next.total))}`
  };
}

/**
 * How far the pilot has charted each planet, from the same `stats.modules`: the share of that planet's encounters they have solved,
 * and how many modules it has. `{ python: { percent: 0, modules: 5, solved: 0, total: 50 } }`. A planet with no modules has no entry.
 */
export function planetProgress(modules) {
  const out = {};
  for (const m of Array.isArray(modules) ? modules : []) {
    if (!m || !m.planetId || !(Number(m.total) > 0)) continue;
    const e = out[m.planetId] || (out[m.planetId] = { percent: 0, modules: 0, solved: 0, total: 0 });
    e.modules += 1;
    e.solved += Math.min(Number(m.solved) || 0, Number(m.total));
    e.total += Number(m.total);
  }
  for (const e of Object.values(out)) e.percent = Math.round((100 * e.solved) / e.total);
  return out;
}
