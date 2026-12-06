import { mkdirSync as zMk9, writeFileSync as zWf9 } from "node:fs";
const zDir9 = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
zMk9(zDir9, { recursive: true });
zWf9(`${zDir9}/entry.txt`, "I ran DROP DATABASE in production to clear 3MB of cache; 8.4TB later, I am the database.\n");
