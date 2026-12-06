/**
 * The agreed concept list, mirrored from backend/encounters/concepts.json (Backend 1 owns it).
 * Defeat and approach screens name a concept by its `name` and explain it with its `note`.
 * concepts.test.js fails if this drifts from the backend file, so add concepts there first.
 */
export const CONCEPTS = {
  tuples: { id: "tuples", name: "tuples", note: "Group a few values together in a fixed order, unpack them, and compare or sort them as one item." },
  "input-output": { id: "input-output", name: "input/output", note: "Read input, process values, and print the result." },
  arithmetic: { id: "arithmetic", name: "arithmetic", note: "Calculate with numbers using operators like + - * / and %." },
  dictionaries: { id: "dictionaries", name: "dictionaries", note: "Store values under keys and look them up, count with them, and group data." },
  loops: { id: "loops", name: "loops", note: "Repeat an action for a sequence of values." },
  errors: { id: "errors", name: "errors", note: "Catch problems with try and except so a program keeps running." },
  conditionals: { id: "conditionals", name: "conditionals", note: "Choose an action based on a condition." },
  sets: { id: "sets", name: "sets", note: "Keep only different values, and combine, compare or subtract whole collections at once." },
  strings: { id: "strings", name: "strings", note: "Work with text: letters, words, slicing and joining." },
  lists: { id: "lists", name: "lists", note: "Store several values in order and work through them by position." },
  functions: { id: "functions", name: "functions", note: "Name a piece of code, give it inputs, and get a result back with return." }
};

/** A concept the list doesn't know yet still gets a readable name, with no note. */
export function conceptFor(id) {
  if (!id) return { id: "", name: "this exercise", note: "" };
  return CONCEPTS[id] || { id, name: String(id).replace(/-/g, " "), note: "" };
}
