import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The One-Sentence Debugging Rule (192 chars, limit 200):
// names a real trap — a race condition that only shows under load —
// and hands over a move a developer can run the same day.
const RULE =
  "Priya's test passes alone and dies under load: it is a race wearing a costume — run it with 1,000 threads and a 10 ms sleep in the suspect loop; if the crash moves, you found the shared state.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 chars,
// not only whitespace. Enforce it here so a bad rule fails loudly
// instead of shipping an invalid entry.
if (RULE.length < 1 || RULE.length > 200 || RULE.trim().length === 0) {
  throw new Error(`Rule must be 1-200 chars, got ${RULE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, RULE, "utf8");

// Confirm the file holds exactly the rule — no trailing newline added.
if (readFileSync(OUTPUT_PATH, "utf8") !== RULE) {
  throw new Error("entry.txt does not match the rule exactly");
}
