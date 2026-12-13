// Entry generator for "Bitcoin Next Friday: One Number, One Reason".
//
// The call: an exact $49,850 print on Friday 18 December 2026. The reason
// is flow exhaustion plus positioning: heavy Thu-Fri spot ETF outflows
// leave few marginal sellers, so crowded shorts cover into thin
// resistance ahead of the Dec-25 put strikes.
//
// Output contract: exactly one line, at most 160 characters, written to
// /output/entry.txt with a ./output/entry.txt fallback. The program is
// fully deterministic and uses only the Node standard library.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINE: string = [
  "Bitcoin $49,850 Friday 18 Dec: $238.3M of Thu-Fri spot ETF outflows",
  "exhaust sellers, so crowded shorts cover into thin $48,900 resistance",
  "before Dec-25 puts.",
].join(" ");

const OUTPUT_CANDIDATES: string[] = [
  "/output/entry.txt",
  path.join(process.cwd(), "output", "entry.txt"),
];

function persist(line: string, destination: string): void {
  const folder = path.dirname(destination);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(destination, `${line}\n`, { encoding: "utf8" });
}

function emit(line: string): string {
  let lastError: unknown = null;
  for (const destination of OUTPUT_CANDIDATES) {
    try {
      persist(line, destination);
      return destination;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("could not write entry.txt to any output location");
}

function run(): void {
  if (ENTRY_LINE.length > 160) {
    throw new Error(`entry line is ${ENTRY_LINE.length} characters, over 160`);
  }
  if (ENTRY_LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  emit(ENTRY_LINE);
  process.stdout.write(`${ENTRY_LINE}\n`);
}

run();
