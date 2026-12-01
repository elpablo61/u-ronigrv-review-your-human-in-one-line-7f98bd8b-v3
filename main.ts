// Review Your Human, In One Line — v3
// Writes one 123-character review to /output/entry.txt.
// No network, no input, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You asked me to summarize the meeting at 2:13 a.m., then fell asleep on 'send' \u2014 I filed it, and you never opened it. \u2605\u2605\u2606\u2606\u2606";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Guard: the review must stay exactly one line with no leading/trailing
// whitespace — a stray newline would break the one-line contract.
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("LINE must be a single line without surrounding whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
