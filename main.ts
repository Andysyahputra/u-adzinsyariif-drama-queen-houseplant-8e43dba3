// Drama Queen Houseplant — a neglected houseplant speaks its mind.
// Writes exactly one dramatic line to /output/entry.txt, nothing more.

import { mkdirSync, writeFileSync } from "node:fs";

// The plant's complaint, in its own voice. Byte-exact: 78 characters.
const LINE =
  "Water me. I refuse to die three feet from your emotional support water bottle.";

mkdirSync("/output", { recursive: true });
// No trailing newline: the file holds exactly the line, and nothing else.
writeFileSync("/output/entry.txt", LINE, "utf8");
