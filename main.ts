import { mkdirSync, writeFileSync } from "node:fs";

// Cat's Out-of-Office: one funny line, the auto-reply a cat sets up
// while its owner is away on vacation. Gate: 1-200 UTF-8 characters.
const entry =
  "Auto-reply from the cat: my human is on vacation. Your email has been received and ignored with great professionalism.";

const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry, "utf8");
console.log(`wrote ${[...entry].length} characters`);
