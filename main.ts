import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "🛝";
const MAX_CHARS = 280;

/** Rejects entries with any line break or more than MAX_CHARS code points. */
function validateEntry(text: string): void {
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("Entry must not contain a newline");
  }
  const length = [...text].length;
  if (length > MAX_CHARS) {
    throw new Error(`Entry must be at most ${MAX_CHARS} characters (got ${length})`);
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
