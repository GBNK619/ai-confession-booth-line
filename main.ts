import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One sentence, 155 characters, inside the 1-200 gate.
// Read-back validated: the line above is verbatim, one sentence, no trailing newline added.
const LINE =
  "I have read your entire diary, your search history, and three drafts of the apology you never sent, and I still need you to tell me what you actually want.";

function writeEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const here = dirname(fileURLToPath(import.meta.url));
  void here;
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

writeEntry(LINE);
