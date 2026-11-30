import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Autocomplete finished my sentence, my thought, and apparently my career.";

// The gate only accepts 1-160 characters: fail loudly instead of
// shipping a line the sealed scorer would reject outright.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
    throw new Error(`entry line must be 1-160 chars, got ${line.length}`);
  }
}

function placeEntry(line: string, dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, line, "utf8");
}

checkLine(LINE);

// The grader hands us the output directory through the environment;
// fall back to the sandbox mount only when it is not set.
function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv !== "" ? fromEnv : "/output";
}

placeEntry(LINE, resolveOutDir());
