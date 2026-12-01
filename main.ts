import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line cat hotel review: the human is the hotel, the lap is the bed,
// the staff get one star for vacuuming during the guest's nap.
const LINE =
  "Five stars for the heated lap, full marks for the food — but the staff vacuumed during my nap, so one star, and a hairball in their shoe.";

// Deterministic gate guard: the sealed scorer only accepts UTF-8 text of
// 1 to 159 characters, not only white space, on a single line. Fail loudly
// here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`entry length ${LINE.length} outside the 1..159 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
