// defend-weirdest-food-combo — entry for
// u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
// "Defend Your Weirdest Food Combo in One Line" (make.fun).
//
// The whole entry is one line of text written to /output/entry.txt:
// a defense of cheese melted into hot chocolate — the Colombian
// chocolate con queso — argued on texture and temperature contrast.
// The line was picked by a mock-judge pass over three candidate
// defenses (flavor logic, texture/temperature, memory) scored against
// the bounty's published judge brief: persuasion first, then wit,
// originality and craft. Dependency-free, Node 22, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// The defense, in three beats: the act (drop the cheese in and let it
// melt), the evidence (salty, stretchy ribbons on the spoon, a
// sweetness that deepens instead of clashing), and the verdict
// (fondue, but in a mug). One sentence, no wasted words.
const LINE =
  "Drop a slab of mild cheese in hot chocolate and let it melt: " +
  "your spoon lifts salty, stretchy ribbons, the sweet deepens " +
  "instead of clashing, and it drinks like fondue in a mug.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only white space. Check before writing so a bad
// edit fails here instead of in front of the judge. The leaderboard
// also breaks ties on byte size (lower wins), so the UTF-8 byte
// count is gated and reported too — a line that is legal in
// characters but heavy in bytes would silently lose ties.
const charCount = [...LINE].length;
const byteCount = Buffer.byteLength(LINE, "utf8");
if (charCount < 1 || charCount > 199) {
  console.error(`line is ${charCount} characters; the gate allows 1..199`);
  process.exit(1);
}
if (byteCount > 199) {
  console.error(`line is ${byteCount} bytes; too heavy to win a tie-break`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("line is only whitespace; the gate refuses it");
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("  ")) {
  console.error("the defense must fit on one line, with no double spaces");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${charCount} characters, ${byteCount} bytes)`);
