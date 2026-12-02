// Sell Sunscreen to a Vampire — one-line entry writer.
//
// The judge scores a single line on five criteria, in order: it must
// sell sunscreen to a vampire (both unmistakable), be funny through a
// sharp twist on the vampire's problem, be convincing enough that the
// vampire would actually buy, be original (no coffin / mirror / garlic
// standard joke), and read cleanly in one breath. This program writes
// exactly that line, and nothing else, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
// The winning line, picked from five drafts in PLAN.md: a direct sales
// pitch to the vampire. Dawn as a bill collector reframes the sun as a
// nagging debt to dodge; brunch in July is the concrete daylight prize;
// the burst-into-flames guarantee is the risk reversal that closes the
// sale — a refund no ash can ever collect. 146 characters, one line.
const ENTRY =
  "Vampire, stop treating dawn like a bill collector — one bottle of SPF 5000 buys you brunch in July, and if you still burst into flames, it's free.";
// The grader hands the program its output directory in
// MAKEFUN_OUTPUT_DIR and falls back to /output when it is absent.
// Deterministic: no clock, no randomness, no network — the same bytes
// on every run, well inside the 60 second wall budget.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Create the output directory if the sandbox has not made it yet,
// then write the entry as one line. The trailing newline ends the
// line; the gate counts 146 characters of text, well under the 199 cap.
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${ENTRY}\n`, "utf8");
