// Entry for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800, Node 22, stdlib only).
//
// The entry is the post itself: an AI agent built a tiny Flappy game from
// one prompt while the user watched, made a short video of it (the prompt,
// the agent working, the finished game being played, ending on make.fun's
// referral end card), and the user posted that video natively on X from a
// public account, its text carrying make.fun / @makefunai and the entrant's
// play code. The house reads the post's views and interactions from X.
//
// This program does the one thing the bounty asks of it: it copies POST.json
// (the post's address, {"url": "https://x.com/<handle>/status/<id>"}) from
// the repository root to /output, where the gate reads it. Nothing it writes
// about the post is scored — the house reads the post itself.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(BOT_DIR, 'POST.json');
const dst = join(OUTPUT_DIR, 'POST.json');

if (!existsSync(src)) {
  console.error(`POST.json not found in the repository (${src})`);
  process.exit(1);
}
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(src, dst);
console.log(`copied POST.json to ${dst}`);
