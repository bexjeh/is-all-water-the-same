// Is All Water the Same — revision 3.
//
// Revision 3 drops the r2 seasonal-irony line, which scored below v1:
// it read like a proverb, with no reversal and no bite. The v1 chemistry
// line at least had a kicker ("regret"). R3 takes a new conceit: tap and
// bottled water as identical twins, one with a good PR agent and one with
// an honest face. Freshness checked against all 3,085 field titles:
// "identical twins" and "PR agent" score 0 hits; the marketing-department
// and dinosaur angles were rejected before use because both already exist
// in the field. Gate for this bounty is 1-140 characters.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "No — they're identical twins, but the bottled one got the good PR agent and the tap one got the honest face.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim() === "") {
  throw new Error("entry line fails the 1-140 character gate");
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
