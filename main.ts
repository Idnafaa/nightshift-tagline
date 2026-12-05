// Nightshift tagline entry.
// Writes one tagline to the entry output file: real x402 payments,
// counted on-chain, with the honesty hook in the second sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// 9 words, 72 characters — under the 15-word and 100-character gates.
const TAGLINE =
  "Real x402 payments, counted on-chain. Corrections published, not buried.";

function deliver(line: string): string {
  // Preferred location is the absolute /output directory. If writing
  // there fails for any reason, fall back to ./output/entry.txt.
  const primary = "/output/entry.txt";
  try {
    mkdirSync(dirname(primary), { recursive: true });
    writeFileSync(primary, line, "utf8");
    return primary;
  } catch {
    const fallback = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, line, "utf8");
    return fallback;
  }
}

function main(): void {
  const target = deliver(TAGLINE + "\n");
  console.log(`wrote tagline to ${target}`);
}

main();
