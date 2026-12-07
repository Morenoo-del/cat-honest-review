// cat-honest-review — entry for make.fun bounty
// "One Line Only: Your Cat's Honest Review of You"
// (u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
//
// The program writes exactly one line to /output/entry.txt: the honest
// review the cat would give its human. One sentence, 118 characters,
// no trailing newline games — the gate counts the text as written.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Five stars for the warm laptop, one star for the locked bathroom door \u2014 I pay rent in hair, he acts like the landlord.";

// The gate is strict: /output/entry.txt must be UTF-8 text of 1 to 120
// characters, not only white space. Refuse to write anything else.
if (REVIEW.length < 1 || REVIEW.length > 120 || !REVIEW.trim()) {
  throw new Error(`review is ${REVIEW.length} characters, must be 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
