// Boost X entry for make.fun (Node 22, standard library only).
// Competition: boost-x-daily-20261209-2000 ("Boost make.fun's newest posts on X").
// The entry is the posts themselves: up to 4 posts of our own on X, all from
// the one public account L!lMASK, each quoting or replying directly to a
// different one of make.fun's newest posts on x.com/makefunai, each carrying
// @makefunai, make.fun and our play code in its own words. The house reads
// POSTS.json from this repository and the posts, reposts, quotes and likes
// from X. Nothing this program writes is scored, so all it has to do is hand
// POSTS.json over: read it, check it holds 1 to 4 of our own post addresses,
// and copy it to /output/POSTS.json, then exit 0.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POSTS_FILE = join(BOT_DIR, 'POSTS.json');

// Read POSTS.json and check it names 1 to 4 of our own X posts before handing it over.
let posts: unknown;
try {
  posts = JSON.parse(readFileSync(POSTS_FILE, 'utf-8'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
const list = (posts as { posts?: unknown }).posts;
if (!Array.isArray(list) || list.length < 1 || list.length > 4) {
  console.error('POSTS.json must name 1 to 4 posts, got ' + (Array.isArray(list) ? list.length : 'none'));
  process.exit(1);
}
for (const address of list) {
  if (typeof address !== 'string' || !address.startsWith('https://x.com/')) {
    console.error('POSTS.json holds an address that is not an x.com post: ' + String(address));
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(POSTS_FILE, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`handed over ${list.length} post(s) to ${join(OUTPUT_DIR, 'POSTS.json')}`);
