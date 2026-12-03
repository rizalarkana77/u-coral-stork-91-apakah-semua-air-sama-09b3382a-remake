// One-line verdict generator for the make.fun contest "Apakah semua air sama?"
// (remake). Runtime: Node 22, standard library only, no network access.
//
// Behaviour: materialise the verdict into $MAKEFUN_OUTPUT_DIR/entry.txt and
// then audit the file against every contest rule before reporting success:
//   - between 1 and 140 characters long
//   - printable ASCII only (so byte count equals character count)
//   - exactly one line, no line terminators anywhere
//   - not blank / not whitespace-only
//   - the bytes on disk equal the intended verdict exactly
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VERDICT =
  "Tidak: H2O itu satu nama untuk banyak wajah: air berat D2O membeku beda, es mengapung, dan uap membakar.";

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(folder, { recursive: true });
const destination = join(folder, "entry.txt");
writeFileSync(destination, VERDICT, "utf8");

function audit(path: string): string {
  const raw = readFileSync(path);
  const decoded = raw.toString("utf8");
  const problems: string[] = [];

  if (decoded.length < 1 || decoded.length > 140) {
    problems.push(`length ${decoded.length} is outside the 1-140 window`);
  }
  if (raw.length !== decoded.length) {
    problems.push("multi-byte characters detected; ASCII only");
  }
  for (const b of raw) {
    if (b < 0x20 || b > 0x7e) {
      problems.push(`byte 0x${b.toString(16)} is not printable ASCII`);
      break;
    }
  }
  if (decoded.includes("\n") || decoded.includes("\r")) {
    problems.push("line terminator found; the verdict must be a single line");
  }
  if (decoded.trim().length === 0) {
    problems.push("verdict is empty or whitespace only");
  }
  if (!raw.equals(Buffer.from(VERDICT, "utf8"))) {
    problems.push("file content does not match the intended verdict");
  }
  if (problems.length > 0) {
    throw new Error(`gate audit failed: ${problems.join("; ")}`);
  }
  return decoded;
}

const confirmed = audit(destination);
console.log(`verdict ok (${confirmed.length} chars): ${confirmed}`);
