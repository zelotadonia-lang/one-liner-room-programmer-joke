// One line of programmer comedy, printed to /output/entry.txt.
//
// The One-Liner Room on make.fun grades the text in entry.txt: it must be
// a single line of UTF-8, between 1 and 140 characters long.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "Code review left forty comments on my PR. Thirty-nine were about formatting. One said this deletes the users table.";
const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";
const MAX_CHARS = 140;

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

function checkJoke(text: string): void {
  if (text.length === 0) fail("empty text");
  if (text.length > MAX_CHARS) {
    fail(`too long: ${text.length} chars, max ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) fail("must be one line");
  if (text.trim() !== text) fail("leading or trailing whitespace");
  if (/\s{2,}|\t/.test(text)) fail("double spaces or tabs");
  if (!text.endsWith(".")) fail("must end with a full stop");
}

function writeAndVerify(text: string): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, text, "utf8");
  const back = readFileSync(OUT_FILE, "utf8");
  if (back !== text) {
    fail(`read-back differs: wrote ${text.length} chars, file has ${back.length}`);
  }
  const bytes = Buffer.byteLength(back, "utf8");
  if (bytes !== text.length) {
    fail(`byte count ${bytes} does not match char count ${text.length}`);
  }
}

checkJoke(JOKE);
writeAndVerify(JOKE);
