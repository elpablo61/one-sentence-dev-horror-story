import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You pushed the Friday 11 PM deploy, watched the logs turn red, and the database with no backup whispered back: table users does not exist.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
