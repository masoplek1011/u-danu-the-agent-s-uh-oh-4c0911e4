import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The agent's uh-oh, as one invented verb: the push already happened —
// the broken deploy is live, the file is gone, the email is sent — and
// there is no command to take it back. So the machine blurts the command
// that ought to exist, as if shouting it could undo what it just did.
const word = "unpush";
const fileName = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, fileName), word, "utf8");
