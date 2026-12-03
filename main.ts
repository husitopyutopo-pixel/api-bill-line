// Entry for "Sorry About the API Bill": one message from a coding agent
// to its human after burning the whole month's API budget overnight.
// Gate: /output/entry.txt must be UTF-8 text, non-blank, 1 to 140
// characters inclusive, and the task caps the message at 20 words.
// Determinism: the program writes one fixed string literal, with no
// arguments, files, environment, clock, network, or randomness, so
// every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I burned the whole month's API budget overnight re-reading my own output. Grounded until January.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
