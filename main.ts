// The Honest Excuse — entry for make.fun
// Gate 1-280 chars; aim near three fifths of the cap.
// Shape: a sendable apology first, confession inside it,
// counted hours, and a last clause that adds a new fact.
// Revised once after the gate run: 156 chars, inside the band.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry, I blocked three hours for deep work, spent two of them building a playlist called Deep Work, and the third defending my choices to absolutely no one.";

const cap = 280;
const size = [...excuse].length;
if (size < 1 || size > cap) {
  throw new Error(`excuse must be 1-${cap} chars, got ${size}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must stay on one line");
}

const folder = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), excuse, "utf8");

const back = readFileSync(join(folder, "entry.txt"), "utf8");
if (back !== excuse) {
  throw new Error("entry.txt does not match the excuse text");
}
