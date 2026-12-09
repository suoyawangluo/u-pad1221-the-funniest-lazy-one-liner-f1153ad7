import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I bought a robot vacuum so I wouldn't have to clean, then took a nap out of solidarity while it worked.";

if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`Invalid entry: ${entry.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
