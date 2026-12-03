/**
 * Has the pilot just cleared a module? Pure functions, plus one small fetch.
 *
 * The answer comes from the progress check the hangar and the module map already use: `GET /api/modules/<slug>/progress` says
 * whether every encounter of the module is solved, and `GET /api/modules` lists the modules in play order (for "Next: Loops").
 * The console reads it before a pilot starts an encounter and again after a win; a module that was not complete before and is
 * complete after is a module just cleared. Replaying an encounter in a module that was already complete never celebrates again.
 */

/** The module whose clearing unlocks the Starfarer suit. The hangar gates the suit on this module's progress, so the scene does too. */
export const SUIT_MODULE = "python-basics";

/** The suit that module earns (the one suit that is locked today). */
export const STARFARER = { id: "starfarer", name: "Starfarer set", blurb: "Deep navy plating with amber trim, made for the long flights past the first planet." };

/**
 * One module's state from the two API answers, or null when the progress answer is missing or malformed.
 * `next` is the module after it on the same planet ({ slug, title }), or null for the last one.
 */
export function readClearInfo(progressJson, modulesJson) {
  const p = progressJson?.progress;
  if (!p || typeof p.slug !== "string" || typeof p.complete !== "boolean") return null;
  const modules = Array.isArray(modulesJson?.modules) ? modulesJson.modules : [];
  const me = modules.find((m) => m.slug === p.slug);
  const next = me
    ? modules
        .filter((m) => m.order > me.order && (!m.planetId || m.planetId === (me.planetId ?? p.planetId)))
        .sort((a, b) => a.order - b.order)[0]
    : null;
  return {
    slug: p.slug,
    title: String(p.title || ""),
    planetId: p.planetId,
    complete: p.complete,
    solved: Number(p.solvedCount) || 0,
    total: Number(p.totalCount) || 0,
    next: next ? { slug: next.slug, title: String(next.title || "") } : null
  };
}

/** What to show for a pilot who has just won. `before` and `after` are readClearInfo results. Null when nothing was cleared. */
export function celebrationFor({ before, after } = {}) {
  if (!before || !after || before.complete || !after.complete) return null;
  return { info: after, suit: after.slug === SUIT_MODULE ? STARFARER : null };
}

/** Reads both answers for one module. Null when the pilot is signed out, offline or the module is unknown: no celebration then. */
export async function loadClearInfo(slug, fetchFn = fetch) {
  if (!slug) return null;
  try {
    const get = async (url) => {
      const res = await fetchFn(url, { cache: "no-store" });
      return res.ok ? res.json().catch(() => null) : null;
    };
    const [progress, modules] = await Promise.all([get(`/api/modules/${encodeURIComponent(slug)}/progress`), get("/api/modules")]);
    return readClearInfo(progress, modules);
  } catch {
    return null;
  }
}
