import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone's last words at 1% battery: one line, in the phone's own voice.
// Fresh angle: the phone has already spent its final words fixing the
// owner's typos, so the punchline is what it leaves behind.
const LINE =
  "My last words? Already spent \u2014 on autocorrect. You're on your own now. Good luck spelling 'definitely'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// The gate accepts 1 to 200 characters; fail loudly instead of shipping
// an over-long line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-200`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
