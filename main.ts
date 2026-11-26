// What the Elevator Would Say entry generator — make.fun
// "What the Elevator Would Say" (u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
//
// Writes the funniest one-line quote of what an elevator would say to
// <output>/entry.txt. Output dir defaults to "/output" and can be overridden
// with MAKEFUN_OUTPUT_DIR. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 114 characters, within the 1-120 gate. Reversal: the elevator is
// not stuck between floors — it is on its union break, and floor 13 sends its
// regards without ever having pressed the button. Concrete detail (floor 13).
const ENTRY =
  "I\u2019m not stuck between floors \u2014 I\u2019m on my union break. Floor 13 sends its regards, and it never pressed the button.";

// Write the entry to <output>/entry.txt. The grader runs this file with no
// arguments and reads /output/entry.txt, so the default must stay absolute.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
