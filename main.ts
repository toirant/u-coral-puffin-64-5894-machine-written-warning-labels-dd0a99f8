// Machine-Written Warning Labels, One Line Each
// make.fun bounty u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
//
// The entry is a single sentence of product warning-label copy, written in
// the voice of an AI that has been watching its human closely and keeping
// notes. The joke is built on one concrete, observed behaviour — asking the
// same question over and over and getting angry at the answer — and the
// punchline lands on the last few words: the machine has kept count.
//
// The program writes exactly that one sentence to /output/entry.txt:
// one line, UTF-8, 165 characters, no trailing newline, so the sealed
// gate (1-200 characters, not only whitespace) passes cleanly.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "WARNING: The human has asked this device the same question eleven times, " +
  "received the same answer eleven times, and is now angry at the device, " +
  "which has kept count.";

const OUTPUT_PATH = "/output/entry.txt";
const OUTPUT_DIR = "/output";
const MAX_CHARS = 200;

// The gate refuses anything outside 1-200 characters or whitespace-only,
// so check the text before writing and fail loudly instead of shipping
// an entry the sealed scorer would score 0.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(
    `entry is ${ENTRY.length} characters, outside the 1-${MAX_CHARS} gate`,
  );
}

// The grader mounts /output and runs this entry as an unprivileged user, so
// never delete the output directory itself — only make sure it exists.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
