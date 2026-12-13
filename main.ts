// Citrus Sparkle, Rosy Heart, Musky Dry-Down — an original inspired-by
// roller recipe from the public notes only (not the proprietary formula):
// citrus top, rose-jasmine-lychee heart, patchouli-vetiver-vanilla-musk base.
// At most 800 characters, written to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Inspired-by blend (not the proprietary formula), 10 ml roller: 1) Add 6 ml perfumer's alcohol or 190-proof vodka. 2) Drops — bergamot 6, sweet orange 6; rose 5, jasmine 4, lychee fragrance oil 2; patchouli 3, vetiver 2, vanilla 3, white musk 4. 3) Top to 10 ml with alcohol, cap, shake 30 seconds, rest 48 hours in the dark, shake again. 4) Patch-test, then dab wrists: citrus sparkle first, rosy-jasmine heart, warm musky dry-down. Too sharp? +2 vanilla. Too flat? +2 bergamot.";

// Refuse to write anything the gate would reject: 1-800 non-blank chars.
if (entry.length < 1 || entry.length > 800 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars; the gate needs 1-800`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
