import { mkdirSync, writeFileSync } from "node:fs";

// Candidates considered (199-character cap, judged on wit, wallet's-eye
// voice, specificity, and how hard the joke lands):
// 1. One star: he feeds me expired coupons, sits on me eight hours, then
//    wakes me at 2 a.m. to fund a burrito and a gym subscription his shoes
//    have never heard of.
// 2. I arrived fat with payday, got stuffed with receipts, and was emptied
//    at 2 a.m. for glow-in-the-dark socks; now I house lint and one brave
//    moth.
// 3. Service was me handing over my last $20 for 2 a.m. LED socks while a
//    meditation app, unopened since spring, auto-renewed itself.
// 4. Ambiance: back-pocket sauna. Service: stuffed with expired coupons,
//    sat on all day, emptied at 2 a.m. for a singing fish.
//
// #4 has the clearest Yelp frame (star rating, Ambiance, Service) and the
// most wallet-only specifics: being sat on, holding expired coupons, and
// ending empty. Draft 1 ended by explaining the verdict ("I would not
// recommend this owner to any wallet", 180 characters, run and checked).
// Revision: move the verdict up front as Yelp's "Would not return", then
// end on what is physically left inside the wallet — lint and a grudge —
// so the last image is the punchline instead of an explanation.
const message =
  "★☆☆☆☆ Would not return. Ambiance: back-pocket sauna; service: stuffed with expired coupons, sat on all day, emptied at 2 a.m. for a singing fish. I now hold lint and a grudge.";

const characters = [...message].length;
if (characters > 199) {
  throw new Error(`message is ${characters} characters, over the 199 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
console.log(message);
