// Phone at 3%: one dying line, written to entry.txt.
// The joke is a last-words setup with a small betrayal at the end:
// the phone does not fear death, it fears being an accomplice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 3%, my last words: tell my charger I loved it, and tell your ex the 2 a.m. text died with me.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line without line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
