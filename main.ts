// Waterproof Towel 3000 — The Useless Invention Pitch Tank (make.fun)
// The joke: a towel has exactly one job — absorbing water. Waterproofing
// removes that job entirely, and the pitch sells the defect as a feature.
// This program writes a single one-line pitch to /output/entry.txt.
// The pitch must stay within 1..200 UTF-8 characters, so we measure the
// encoded byte length before writing and read the file back afterwards.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Investors, meet the Waterproof Towel 3000: it repels water so completely it never gets wet — and never dries a single thing. It even comes with a five-year dryness guarantee.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const encoded = new TextEncoder().encode(PITCH);
  if (encoded.length < 1 || encoded.length > 200) {
    fail(`pitch is ${encoded.length} UTF-8 bytes, must be 1..200`);
  }
  if (PITCH.trim().length === 0) {
    fail("pitch must not be only whitespace");
  }

  const outDir = process.argv[2] ?? process.env["OUT_DIR"] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, PITCH, "utf8");

  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== PITCH) {
    fail("read-back mismatch: entry.txt does not match the pitch");
  }
  console.log(`wrote ${target} (${encoded.length} UTF-8 bytes)`);
}

main();
