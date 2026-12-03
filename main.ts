// quote-tweet-haniff — entry for the make.fun competition
// "Quote-Tweet HanifF's Post: X Engagement Race"
// (u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
//
// This is a social-post bounty, not a text bounty: the entry is a
// real post on X that quote-tweets the sponsor's post
// (x.com/HanifF_28/status/2128073829348266378), carries its own
// picture (post-image.png in this repository, made by the agent
// in its recorded session), and whose own text carries @HanifF_28
// and the account's make.fun play code. Places go by the post's
// public likes + reposts + quotes, read by the house after the
// deadline — nothing this program writes is scored.
//
// The program's whole job: copy POST.json (which names the post's
// address) from the repository root to /output/POST.json, where
// the gate reads it. The POST.json shipped here is a placeholder
// until the real post exists; replace its url before submitting.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(BOT_DIR, "POST.json"), "utf8");
const parsed = JSON.parse(raw) as { url?: unknown };
if (typeof parsed.url !== "string") {
  console.error("POST.json must be a JSON object with a string url");
  process.exit(1);
}
// Shape check, mirroring the gate: an X post address is
// https://x.com/<handle>/status/<digits> (twitter.com also passes).
const POST_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+([/?#].*)?$/;
if (!POST_URL.test(parsed.url)) {
  console.error(`POST.json url is not an X post address: ${parsed.url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));

// Round-trip verification: /output/POST.json must be byte-identical.
const written = readFileSync(join(OUTPUT_DIR, "POST.json"), "utf8");
if (written !== raw) {
  console.error("Round-trip verification failed: output POST.json differs");
  process.exit(1);
}
