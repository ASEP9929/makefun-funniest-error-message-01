// Funniest Error Message for Real Life Wins
// Writes one single-sentence error message to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ERROR 0x0000004A: Alarm snoozed successfully, and unfortunately your job interview has also been snoozed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
