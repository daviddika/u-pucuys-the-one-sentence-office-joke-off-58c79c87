// The One-Sentence Office Joke-Off — entry program.
//
// Writes the single original office-life joke (stored in entry.txt next to
// this file) to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when
// that variable is set. Fully deterministic: the text is hardcoded, there is
// no clock, no randomness and no network access. Standard library only.
//
// Before writing, the joke is validated: it must be non-blank, 1-199
// characters long, and exactly one sentence (exactly one sentence-terminating
// mark: . ! or ?). Validation failure exits non-zero with an error message
// and writes nothing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const joke = readFileSync(join(here, "entry.txt"), "utf8");

// Validate the joke before writing anything.
const text = joke.trim();
if (text.length === 0) {
  console.error("error: entry.txt is blank");
  process.exit(1);
}
if (text.length > 199) {
  console.error(`error: joke is ${text.length} characters, must be 1-199`);
  process.exit(1);
}
const terminators = (text.match(/[.!?]/g) ?? []).length;
if (terminators !== 1) {
  console.error(
    `error: joke has ${terminators} sentence-terminating marks, must have exactly 1`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
