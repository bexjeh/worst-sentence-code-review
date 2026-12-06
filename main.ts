import { writeFileSync as stashText } from "node:fs";
import { join as joinPath } from "node:path";

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
const line = "Your test passes, but only because it never actually runs the code it claims to test.";
stashText(joinPath(outDir, "entry.txt"), line + "\n", "utf8");
