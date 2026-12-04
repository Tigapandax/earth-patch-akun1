// earth-patch — make.fun akun 1 (@lucky-coyote-10)
// Bounty: u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
// "Planet Earth v2.0 Patch Notes" — one line in the voice of a software
// changelog for Planet Earth v2.0.
// Gate (competition.yaml): /output/entry.txt UTF-8, 1..180 characters,
// not only whitespace.
//
// Draft notes — 3 internal candidates, judged on: genuine patch note,
// real laugh from a specific surprise, sharp true idea recast as a
// software change, straight engineer's face, turn spent inside one line:
//   A) "Fixed: the ozone hole is patched. Regression: sunlight now
//      renders at full brightness, and sunscreen remains a paid add-on."
//      PICKED: planet-scale fix plus an unrequested regression in one
//      line; "paid add-on" keeps the changelog fiction dry and lands
//      the turn at the end.
//   B) "Known issue: gravity still drops toast butter-side down; the
//      planned fix was rolled back because it broke cats landing on
//      their feet." Funny, but toast-and-cats is a borrowed folk joke
//      and it shrinks the planet to a kitchen.
//   C) "Regression: mosquitoes now spawn at 3 a.m. next to your ear at
//      full volume; the mute button from v1.9 has been removed."
//      Relatable, but "spawn" drifts into game-speak and the joke is
//      about bedrooms more than about Earth v2.0 shipping.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fixed: the ozone hole is patched. Regression: sunlight now renders at full brightness, and sunscreen remains a paid add-on.";

const GATE_MIN = 1;
const GATE_MAX = 180;

function validateGate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  const chars = [...text].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`gate: ${chars} chars outside ${GATE_MIN}..${GATE_MAX}`);
  }
  if (text.trim().length === 0) throw new Error("gate: entry is only whitespace");
  if (text.includes("\n")) throw new Error("gate: patch note must be a single line");
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate: entry is not clean UTF-8");
  }
}

function selfTest(): void {
  validateGate(ENTRY);
  if (!ENTRY.startsWith("Fixed:")) throw new Error("selfTest: changelog voice missing");
  if (!ENTRY.includes("Regression:")) throw new Error("selfTest: regression beat missing");
  let threw = false;
  try {
    validateGate("y".repeat(GATE_MAX + 1));
  } catch {
    threw = true;
  }
  if (!threw) throw new Error("selfTest: overlong text was not rejected");
}

function main(): void {
  selfTest();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) throw new Error("read-back mismatch: entry.txt differs from ENTRY");
  validateGate(back);
  console.log(`entry.txt written: ${[...back].length} chars (gate ${GATE_MIN}..${GATE_MAX})`);
  console.log(back);
}

main();
