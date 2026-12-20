// PICKLES AT 2 A.M. — the fridge has watched you stare long enough.
// Mock-judge winner of 5 original candidates (drafts-mockjudge-20261220b.md):
// petty fridge voice, a timed pickle stare, and the blame flipped at the end.
// 114 of 139 gate characters, one line. Writes /output/entry.txt, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2 a.m. again: you opened me, stared at the pickles for a full minute, " +
  "and somehow I'm the one who needs to change.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
