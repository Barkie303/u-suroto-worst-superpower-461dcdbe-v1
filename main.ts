// Worst Superpower: the power to vanish from pigeons alone, while the whole human world keeps watching.
// The joke is the gap between the fantasy power and who it actually fools.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I can turn invisible, but only to pigeons — humans, dogs, and every security camera still see me perfectly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
