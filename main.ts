import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Autocomplete finished my sentence, my thought, and apparently my career.";

// The gate only accepts 1-160 characters: fail loudly instead of
// shipping a line the sealed scorer would reject outright.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
