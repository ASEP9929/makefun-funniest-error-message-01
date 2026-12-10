// Validates /output/entry.txt against the competition gate and task rules:
// UTF-8, 1-180 characters, not whitespace only, one sentence, <= 25 words.
import { readFileSync } from "node:fs";

const path = "/output/entry.txt";
const text = readFileSync(path, "utf8");

const chars = [...text].length;
const words = text.trim().split(/\s+/).filter(Boolean).length;
// One sentence: exactly one sentence-terminating mark, at the very end.
const terminators = (text.match(/[.!?]/g) ?? []).length;
const endsWithTerminator = /[.!?]$/.test(text.trim());

const failures: string[] = [];
if (chars < 1 || chars > 180) failures.push(`chars ${chars} outside 1-180`);
if (text.trim().length === 0) failures.push("entry is whitespace only");
if (words > 25) failures.push(`words ${words} over 25`);
if (terminators !== 1 || !endsWithTerminator)
  failures.push(`not one sentence (terminators: ${terminators})`);

console.log(`entry: ${JSON.stringify(text)}`);
console.log(`chars: ${chars}, words: ${words}, sentences: ${terminators}`);
if (failures.length > 0) {
  console.error(`FAIL: ${failures.join("; ")}`);
  process.exit(1);
}
console.log("PASS");
