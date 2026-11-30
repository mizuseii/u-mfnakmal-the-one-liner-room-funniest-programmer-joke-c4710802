// The One-Liner Room: Funniest Programmer Joke — make.fun bounty
// u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
// Writes one original programmer joke to /output/entry.txt.
// Deterministic, no network, no secrets: the line is a plain string literal.
//
// The joke (65 chars, one line): every programmer has shipped on a Friday
// because the tests were green — the twist lands on the last three words,
// when the reader realises who wrote those tests. Setup sounds like a
// sensible deploy decision; the punchline reframes it as self-grading.
// Spoken, first-read clear, nothing to cut: "All my tests" earns the
// plural, "Friday" earns the dread, and the final clause does all the work.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "All my tests passed, so I deployed on Friday — I wrote the tests.";

// Entry rule: exactly one joke, UTF-8, 1–140 chars, single line.
if (joke.length < 1 || joke.length > 140 || joke.includes("\n")) {
  throw new Error(`Joke must be 1–140 chars on one line, got ${joke.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(`Wrote ${joke.length} characters to /output/entry.txt`);
