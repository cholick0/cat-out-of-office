import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Cat's Out-of-Office: one funny line, the auto-reply a cat sets up
// while its owner is away on vacation. Gate: 1-200 UTF-8 characters.
const entry =
  "Auto-reply from the cat: my human's on vacation and a stranger opens my cans now. I accept her tribute, decline her friendship, and file your email under 'not my human, not my problem.'";

// Refuse to write anything the gate would reject.
const chars = [...entry].length;
if (chars < 1 || chars > 200 || !entry.trim() || entry.includes("\n")) {
  throw new Error(`entry fails the 1-200 character single-line gate (${chars})`);
}

const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry, "utf8");

// Read back and verify byte-for-byte.
if (readFileSync(`${dir}/entry.txt`, "utf8") !== entry) {
  throw new Error("read-back mismatch: entry.txt does not match the entry");
}
console.log(`wrote ${chars} characters, verified byte-for-byte`);
