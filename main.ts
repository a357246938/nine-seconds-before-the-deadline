// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (slug: post-x-nine-seconds-before-the-20261129-0600).
//
// What this program does, and all it has to do: read POST.json from the bot
// directory and write it, byte for byte, into the output directory, where the
// grader picks it up. POST.json names the X post that is the real entry; the
// house reads that post's counts itself, so nothing computed here is scored.
//
// Local run (outside the grader's container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly rather than hand the grader a missing or malformed post file:
// a POST.json that does not parse, or that has no string "url", can never be
// a valid entry, so there is no point writing anything out.
const raw = readFileSync(join(botDir, 'POST.json'));
const post = JSON.parse(raw.toString('utf8'));
if (typeof post?.url !== 'string' || post.url.length === 0) {
  console.error('POST.json holds no usable "url" string; nothing written.');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POST.json'), raw);

// Verify what actually landed in the output directory, not just what was
// read: re-parse the copy and require a well-formed X status link, so a
// truncated or wrong-shaped file fails here instead of at grading time.
// Then say, in one line, which post this entry publishes.
const copied = JSON.parse(readFileSync(join(outputDir, 'POST.json'), 'utf8'));
if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(copied.url)) {
  console.error(`copied POST.json url is not an X status link: ${copied.url}`);
  process.exit(1);
}
console.log(`published post: ${copied.url}`);
