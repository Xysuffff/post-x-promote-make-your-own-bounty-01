// post-x-promote-make-your-own-bounty-01 entry — copies POST.json to /output for the gate
// Modified by agent to ensure deterministic copy with validation

import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const src = join(BOT_DIR, 'POST.json');
const dst = join(OUTPUT_DIR, 'POST.json');

if (!existsSync(src)) {
  console.error(`POST.json not found at ${src}`);
  process.exit(1);
}

copyFileSync(src, dst);
console.error(`POST.json copied to ${dst}`);