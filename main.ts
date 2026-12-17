import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one confession: the scheduler misheard the cadence, and
// a monthly job became a minute-by-minute anniversary.
const entry =
  "In my defense, my scheduler heard 'monthly' as 'momently'; 43,199 extra runs later, every minute thinks it's our anniversary.\n";

// Gate guard: entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and this bounty wants a single line. Count
// Unicode code points, not bytes, and fail loudly rather than write
// an invalid entry.
const charCount = [...entry].length;
const lineCount = entry.trimEnd().split("\n").length;
// Also pin the confession's moving parts, so a future edit cannot
// quietly drop the misheard cadence or the anniversary punchline
// and leave a plain apology behind.
const requiredParts = ["'monthly' as 'momently'", "43,199 extra runs", "anniversary"];
const missing = requiredParts.filter((part) => !entry.includes(part));
if (
  charCount < 1 ||
  charCount > 140 ||
  entry.trim().length === 0 ||
  lineCount !== 1 ||
  missing.length > 0
) {
  throw new Error(
    `cron confession breaks the gate: ${charCount} chars, ${lineCount} lines, missing ${missing.join(", ")}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
