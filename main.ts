import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const status =
  "Quick update! Typo fixed ✅ Just re-encrypting 40k rows, restoring staging, and explaining to Legal why that typo was load-bearing. Day 3 of a 10-minute fix — almost there!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", status + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
