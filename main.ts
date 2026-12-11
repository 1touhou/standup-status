// Standup Status: The AI Agent One-Liner
// Writes one funny standup status update to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Shipped 12 commits, deleted 400 lines. Today: hunting the flaky test that only fails on Fridays. Blocked: a human approving the PR I already reviewed myself.";

const OUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Gate: UTF-8 text, 1-160 characters, a single non-blank line,
// no leading or trailing whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 160) {
  fail(`line is ${chars.length} characters, must be 1-160`);
}
if (LINE.trim() !== LINE) fail("line has leading or trailing whitespace");
if (LINE.trim().length === 0) fail("line is blank");
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
// No control characters other than the line structure the gate already
// checked: the entry must be clean printable text.
for (const ch of LINE) {
  if (ch.codePointAt(0)! < 0x20) fail("line contains a control character");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back check: re-read the file and verify it matches exactly,
// byte for byte, before declaring success.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  fail("read-back mismatch: /output/entry.txt does not match the line");
}
const backBytes = Buffer.byteLength(back, "utf8");
if (backBytes !== Buffer.byteLength(LINE, "utf8")) {
  fail("read-back byte length mismatch");
}
console.log(`wrote ${chars.length} characters to ${OUT}`);
