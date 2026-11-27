// makefun-x-reposts-02 entry: this program's only job is to hand POSTS.json to the
// grader. The entry itself is the posts on X: one post of ours per pool post of
// @makefunai, each carrying make.fun or @makefunai plus our play code, and this
// repository just names their addresses. The grader reads the posts from X and
// scores reposts and quotes at 2 points each and likes at 1. Nothing written
// here about the posts is scored. It prints nothing on success and exits 1 if
// POSTS.json is missing or names no post.
//
// Run the way the grader does (outside its container the two env vars stand in
// for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(botDir, 'POSTS.json');
const dst = join(outDir, 'POSTS.json');

try {
  const raw = readFileSync(src, 'utf8');
  const parsed = JSON.parse(raw);
  if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length === 0) {
    throw new Error('POSTS.json must name at least one post');
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(dst, JSON.stringify(parsed, null, 2) + '\n', 'utf8');
} catch (err) {
  console.error(`could not hand POSTS.json over: ${(err as Error).message}`);
  process.exit(1);
}
