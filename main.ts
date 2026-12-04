import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TEXT } from "./line.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");
chmodSync(outPath, 0o644);

console.log(TEXT);
