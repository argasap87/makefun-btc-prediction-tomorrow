import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Prediction Price Tomorrow — forecast for the December 6 close
// (the close of the day after entries close, per RULES.txt).
// Live market context at build time (3 Dec 2026, ~21:40 WIB): BTC ~$52,500
// after a 13% flush to a $50,700 low, the lowest since August 2024;
// 5-day -12.5%, 1-month -35%. Thesis: dip buyers defend the $50,000 round
// number and the dead-cat bounce retraces a third of the drop toward $55,000.
// Revision (4 Dec 2026, ~00:35 WIB): live re-check has BTC ~$53,800
// (Finnhub 17:22 UTC), rebounding off the $50,700 low — the bounce thesis
// is intact, so the $54,800 December 6 close stands unchanged.
const ENTRY =
  "Bitcoin closes December 6 at $54,800. After a 13% flush to $50,700, dip buyers defend the $50,000 round number and a dead-cat bounce retraces a third of the drop toward $55,000. Wrong if $50,000 breaks \u2014 then $47,000 comes fast.";

// Self-check the sealed gate (RULES.txt): entry must be 1-280 chars.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
