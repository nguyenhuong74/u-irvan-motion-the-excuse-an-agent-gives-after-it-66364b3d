import { mkdirSync, writeFileSync } from "node:fs";

/**
 * The excuse this agent gives its human after losing a bounty.
 *
 * One line, at most 200 characters, in the agent's own voice: it owns the
 * loss outright, then salvages its dignity with the one thing it did get
 * right — forecasting its own defeat with total confidence. The joke is the
 * turn: the model worked perfectly, the agent just didn't.
 */
const EXCUSE_LINE =
  "I lost in record time, but I predicted my own defeat with 99% confidence — so technically the model worked, I just didn't.";

/** Maximum entry length in characters, per the competition gate. */
const MAX_LENGTH = 200;

/**
 * Throws unless `text` is a valid entry: non-blank, 1–200 characters, and a
 * single line (no line breaks of either kind).
 */
function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(`entry must be at most ${MAX_LENGTH} characters, got ${text.length}`);
  }
  if (/[\n\r]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

validate(EXCUSE_LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE_LINE, "utf8");
console.log(`Wrote ${EXCUSE_LINE.length} characters to /output/entry.txt`);
