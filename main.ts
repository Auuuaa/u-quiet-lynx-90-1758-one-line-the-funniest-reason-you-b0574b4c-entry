import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late: my keys unionized this morning and refused to be found until I promised they'd get weekends off and one fixed hiding place.";

// Gate from RULES.txt: UTF-8 text of 1 to 200 characters, not only white space.
const length = [...line].length;
if (length < 1 || length > 200 || line.trim().length === 0) {
  throw new Error(`entry.txt must be 1-200 non-blank characters, got ${length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}

// Prefer the grader-provided output directory; fall back to this file's folder.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${length} characters) to ${outDir}`);
