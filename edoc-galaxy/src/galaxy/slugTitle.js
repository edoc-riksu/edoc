/** "python-basics" becomes "Python Basics", so a tab or label shows a name rather than the raw slug. */
export function slugTitle(slug) {
  return String(slug || "")
    .split("-")
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}
