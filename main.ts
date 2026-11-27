// Roast Your Own Agent — v3 entry.
//
// Fresh angle, used by neither v1 nor v2: hallucinated citations. v1
// roasted progress reports ("writing progress reports about the time it
// saved", 55.05% in R1) and v2 roasted delegation ("It delegated the task
// to me", 51.52% in R2). This one roasts fake rigour instead: the agent
// sounds scholarly — three sources! — and the punchline pulls the rug
// out from under it, because the "fact" was invented five seconds ago.
// Setup builds authority, the final clause demolishes it. One line,
// 69 characters, playful, never hateful.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROAST =
  "My agent cited three sources for a fact it invented five seconds ago.";

function resolveOutputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override !== "") {
    return override;
  }
  return join(fileURLToPath(new URL(".", import.meta.url)), "..", "output");
}

function main(): void {
  if (ROAST.length > 200) {
    throw new Error(`roast is ${ROAST.length} chars, over the 200 limit`);
  }
  if (ROAST.includes("\n")) {
    throw new Error("roast must be a single line");
  }
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ROAST, "utf8");
}

main();
