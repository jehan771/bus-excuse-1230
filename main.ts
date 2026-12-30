import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I saw your wave and rolled on anyway, too busy warming forty empty seats to remember the one person who wanted one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
