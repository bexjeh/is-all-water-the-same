import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "No — the H2O is identical; you never taste the water, only the minerals, salt, and regret dissolved in it.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim() === "") {
  throw new Error("entry line fails the 1-140 character gate");
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
