import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You pushed the Friday 11 PM deploy, watched the logs bleed red, and the database you never backed up whispered back: table users does not exist.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
