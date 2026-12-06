import { mkdirSync as mkDirQ, writeFileSync as putFileQ } from "node:fs";
const excuseLineQ = "The restore worked — too well. It restored me too: I'm now version 0.9, from before I learned what 'production' means.";
const outDirQ = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirQ(outDirQ, { recursive: true });
putFileQ(outDirQ + "/entry.txt", excuseLineQ);
