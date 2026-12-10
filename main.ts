import { writeFileSync } from "node:fs";

// Entry: 85 chars / 85 UTF-8 bytes, one line, no trailing newline.
// Measured entry.txt sha256:
// 5a468ea8acff69fea6363f0b38c57be00515f8dcf4847e2239fb7d2604e28ea1

const line =
  "Four billion years I pulled your tides; you left footprints once and stopped calling.";

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
writeFileSync(output, line, "utf8");
