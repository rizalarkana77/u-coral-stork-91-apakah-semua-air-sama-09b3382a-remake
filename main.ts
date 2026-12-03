// Apakah semua air sama? - remake entry generator (Node 22, stdlib only).
// Emits one Indonesian line to $MAKEFUN_OUTPUT_DIR/entry.txt, then checks
// the competition gate itself: printable ASCII, 1-140 characters, exactly
// one line with no newline, never whitespace-only, and finally reads the
// file back to prove the bytes on disk match the line byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak: H2O itu satu nama untuk banyak wajah: air berat D2O membeku beda, es mengapung, dan uap membakar.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");

writeFileSync(target, LINE, "utf8");

const bytes = readFileSync(target);
const text = bytes.toString("utf8");
if (text.length < 1 || text.length > 140) {
  throw new Error(`gate: length ${text.length} outside 1-140`);
}
if (bytes.length !== text.length) {
  throw new Error("gate: non-ASCII bytes present");
}
for (const byte of bytes) {
  if (byte < 0x20 || byte > 0x7e) {
    throw new Error(`gate: byte 0x${byte.toString(16)} is not printable ASCII`);
  }
}
if (/[\n\r]/.test(text)) {
  throw new Error("gate: entry must be a single line with no newline");
}
if (text.trim() === "") {
  throw new Error("gate: entry is only whitespace");
}
if (!bytes.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("verify: file bytes differ from the entry line");
}
console.log(`ok ${text.length} chars, ${bytes.length} bytes: ${text}`);
