// The Dinner Table Argument Line — entry program.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fresh pasta is just dried pasta that gave up early, and this table paid nine dollars a plate for the surrender.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
