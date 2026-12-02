// The Dinner Table Argument Line — entry program.
// Angle: the kids' menu defended; its judges indicted over dressed-up nuggets.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The kids' menu is the best menu, and the people judging it order the same nuggets in a fancier font.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
