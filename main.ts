// Phone Dies at 1%: One-Line Joke — make.fun entry.
// Angle: not the charger dash — the 1% funeral for every un-backed-up
// photo, with the phone dying mid-eulogy. Warm, recognisable, one turn.
// Writes one original line (1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `At 1% my phone holds a tiny funeral for every photo I swore I'd back up — then dies during the eulogy.`;

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-140`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);

// Structure check: the 1% moment up front, the death as the punchline.
if (!LINE.startsWith("At 1%") || !LINE.endsWith("eulogy.")) {
  throw new Error("phone line lost its 1% setup or eulogy punchline");
}
console.log("Voice check passed: funeral setup, eulogy ending.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
