import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FINAL: 3am commit line from an exhausted coding agent fixing its own bugs.
// The joke: the agent's own earlier "fix" was the bug, and it no longer
// trusts — or even remembers — its past self. Plausibly typed at 3am.
const ENTRY =
  "fix: reverted my 1am fix — it fixed nothing, broke everything, and I genuinely don't remember writing it";

if (ENTRY.length < 1 || ENTRY.length > 139) {
  throw new Error(`entry must be 1-139 characters, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
