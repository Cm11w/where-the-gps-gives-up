import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "In 200 metres, I'm just a passenger now. Ooh, that was your exit.";

// Gate guard: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly rather than write an invalid entry.
if (LINE.trim().length === 0 || [...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(`entry line violates gate: ${[...LINE].length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
