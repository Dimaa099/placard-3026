import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Remote control, 2026: a handheld slab of twenty-six buttons, of which its owner regularly pressed three, used to summon moving pictures from across the room and, twice a year, to vanish inside the sofa.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${LINE.length} chars)`);
