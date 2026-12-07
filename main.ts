// Deterministic one-line worst sentence in a code review.
// No network, randomness, clock, or input is used; the line never changes.
// It only makes /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "LGTM — I'm assuming the failing CI test is lying, since the one you muted locally was apparently the only honest witness.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
