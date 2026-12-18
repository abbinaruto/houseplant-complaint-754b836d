// Houseplant's complaint after a week unwatered: wounded dignity
// with quiet menace. The cactus — the one plant that is fine —
// delivers the verdict, which makes the neglect sting twice.
import { mkdirSync, writeFileSync } from "node:fs";

const complaint =
  "Day seven without water. I've told the cactus everything. " +
  "He says you're dead to us too, and he's thriving.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, complaint);
