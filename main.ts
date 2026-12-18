import { mkdirSync, writeFileSync } from "node:fs";

// Cat's Out-of-Office: one funny line, the auto-reply a cat sets up
// while its owner is away on vacation. Gate: 1-200 UTF-8 characters.
const entry =
  "Auto-reply from the cat: my human is on vacation, so a stranger opens my cans now. I accept her tribute, decline her friendship, and have filed your email under 'not my human, not my problem.'";

const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry, "utf8");
console.log(`wrote ${[...entry].length} characters`);
