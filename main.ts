// One Emoji for the Market Today — entry: the bloodbath, in one glyph.
// Today, 5 Dec 2026, the market bled: Bitcoin flushed to ~$41,541 in a
// $3.7B liquidation cascade, a capitulation wick with ETF outflows capping
// any bounce. One emoji says it all: the drop of blood.
// The entry must be exactly one emoji and nothing else — no words, no
// spaces, no newline — so it is written as raw UTF-8 bytes, byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";

// 🩸 drop of blood — the bloodbath, legible at a glance.
const EMOJI = "\u{1FA78}";

// Sanity check at build time: the pick must be exactly one grapheme cluster.
if ([...EMOJI].length !== 1) {
  throw new Error("entry emoji must be exactly one grapheme cluster");
}

const bytes = Buffer.from(EMOJI, "utf8");

// Create /output if missing; never remove the /output directory itself.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);
