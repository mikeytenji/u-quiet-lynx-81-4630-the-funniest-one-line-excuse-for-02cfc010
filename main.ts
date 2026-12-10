import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const line =
  "My neighbor's toddler hid one shoe in the rice cooker, and I respect the strategy too much to be mad.";

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 120) {
    throw new Error("entry must be 1 to 120 characters");
  }
  if (text.trim().length === 0 || text !== text.trim()) {
    throw new Error("entry must not be only whitespace or padded");
  }
  for (const ch of chars) {
    const n = ch.codePointAt(0) as number;
    if (n < 32 || n === 127) {
      throw new Error("entry must be exactly one line with no control characters");
    }
  }
}

validate(line);

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputEnv = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputDir = isAbsolute(outputEnv) ? outputEnv : resolve(botDir, outputEnv);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + String.fromCharCode(10), "utf8");
console.log(line);
