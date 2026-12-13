// One Line to Your Boss You'd Never Send — make.fun entry
// Writes ONE line (at most 200 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt, falling back to ./entry.txt).
//
// Candidates considered:
// 1. Congrats on presenting my idea as yours in the all-hands — next time
//    I'll bill you for the slides and the silence. (114 chars)
// 2. Your 2am 'quick question' got a 2:03am fix and a 9am all-hands where
//    it became your idea — next time, the invoice follows. (122 chars)
// 3. Congrats to your nephew on my promotion; final_v7_REAL has had three
//    owners this week and somehow I'm still the unpaid one. (123 chars)
// 4. Thanks for renaming final_v7_REAL at 11:48pm and presenting my fix
//    at 9am — the file got credit faster than I did. (114 chars)
// 5. Per my 2am fix and your 9am all-hands, my idea has your name, my
//    slides have your logo, and my silence is no longer free. (121 chars)
// Winner: candidate 1 tightened with the exact 2am -> 9am moment, so the
// stolen-idea all-hands lands in one read and "bill you for the slides
// and the silence" closes it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Congrats: my 2am fix became your 9am all-hands idea — next time I'll bill you for the slides and the silence.";

// Validate against the bounty gate before writing anything.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${charCount}`);
}
if (!entry.trim()) {
  throw new Error("Entry must not be only white space");
}
if (entry.includes("\n")) {
  throw new Error("Entry must be one line");
}
if (entry !== entry.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  console.log(`Wrote ${join(outDir, "entry.txt")}`);
} catch {
  writeFileSync("entry.txt", entry, "utf8");
  console.log("Wrote ./entry.txt (fallback)");
}

console.log(`Entry (${charCount} characters): ${entry}`);
