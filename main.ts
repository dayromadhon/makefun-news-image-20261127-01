// The World Today — 27 November 2026.
// The entry is a finished front page (entry.png). This program hands it in:
// it reads entry.png, checks the PNG signature, and writes the same bytes to
// the output directory. Every run writes identical bytes; no network, no
// randomness, nothing is generated at run time.
//
// One thing this program deliberately does NOT do: delete the output
// directory first. The grader's output folder can be a mounted volume, and
// removing a mount point fails — so it only creates the folder if missing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");

const bytes = readFileSync(src);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((b, i) => bytes[i] === b)) {
  throw new Error("entry.png is not a PNG file");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), bytes);
