import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The vacuum's alibi: one line, deadpan, smug about its sensors,
// with the punch at the end.
const LINE =
  "I did not miss that spot. My sensors logged the dust bunny as a tenant paying rent in crumbs, so eviction requires 30 days' notice.";

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
