import { mkdirSync, writeFileSync } from "node:fs";

// The review is built from the four beats a wallet can actually testify
// about: the star rating it would leave, the place it lives, the service
// it endured, and what is physically left inside it afterwards.
// Keeping the beats separate makes the 199-character budget easy to audit:
// each part can be trimmed on its own without breaking the Yelp frame.
const rating = "★☆☆☆☆";
const verdict = "Would not return.";
const ambiance = "Ambiance: back-pocket sauna;";
const service =
  "service: stuffed with expired coupons, sat on all day, emptied at 2 a.m. for a singing fish.";
// The closing inventories what remains after the 2 a.m. emptying, so the
// joke ends on evidence the wallet is still carrying, not on a summary.
const closing = "I now hold lint and a grudge.";

const review = [rating, verdict, ambiance, service, closing].join(" ");

// Count Unicode code points, not UTF-16 units, so the star glyphs are
// measured the same way the gate measures the finished line.
const length = [...review].length;
const limit = 199;
if (length > limit) {
  throw new Error(`review is ${length} characters, over the ${limit} limit`);
}
if (review.includes("\n")) {
  throw new Error("review must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);
