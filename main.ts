// Call the Bitcoin number — make.fun entry.
// Writes one definite BTC/USD call for 00:00 UTC on 8 December 2026 plus one
// sentence of reasoning to /output/entry.txt (gate: 1-280 characters).
// The call is fixed at build time from the price verified then (CoinGecko:
// BTC $43,783 at 2026-12-06 02:53 UTC); the kit brief says no data feed,
// and the grading sandbox has no network, so there is no live fetch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin: $44,600 at 00:00 UTC on 8 December 2026 — the $43,000 dip low holds, spot ETF inflows resume into the Fed's December meeting, and the rebound clears $44,000 resistance.";

// Gates from the competition: 1-280 characters, one definite number plus one
// sentence of reasoning. Guard keeps a safety margin under the cap.
const MAX_CHARS = 275;

function main(): void {
  const line = CALL.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("call is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`call is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("call must be a single line");
  }
  // The judge scores number + reason paired: the line must carry one
  // definite dollar price and end on a complete reasoning sentence.
  if (!/\$\d{1,3}(,\d{3})+/.test(line)) {
    throw new Error("call must contain one definite dollar price");
  }
  if (!line.endsWith(".")) {
    throw new Error("call must end on a complete sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
