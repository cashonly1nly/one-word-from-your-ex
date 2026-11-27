import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// one-word-from-your-ex — the one word my ex would use to describe me.
// Entry word: "exhausting".
// Why this word: it is the classic ex verdict — painfully honest, instantly
// relatable, and funny precisely because it is true. Everyone has been
// called exhausting, or has called someone exhausting, and the sting is
// that the entrant plainly knows it. It lands in one beat with no
// explanation, and no near synonym ("tiring", "draining") carries the
// same blunt, lived-in edge. Deterministic: the same word every run, no
// randomness, no network, no reading anything outside this repository.
const ENTRY_WORD = "exhausting";

// Guard: the gate requires /output/entry.txt to be UTF-8 text of 1-24
// characters, not only whitespace. The word is 10 characters; it is
// written with no trailing newline so the entry is exactly one word and
// as small as possible (fewer bytes wins an exact tie on the leaderboard).
if (
  ENTRY_WORD.length < 1 ||
  ENTRY_WORD.length > 24 ||
  ENTRY_WORD.trim() !== ENTRY_WORD ||
  /\s/.test(ENTRY_WORD)
) {
  throw new Error("entry word must be one word of 1-24 characters");
}

const outDir =
  process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_WORD, "utf8");
chmodSync(outPath, 0o644);

// Read-back verification: the file on disk must hold exactly the entry
// word before we report success. A silent truncation or stray byte must
// fail loudly here.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_WORD) {
  throw new Error("entry.txt read-back mismatch: file content is not the entry word");
}
