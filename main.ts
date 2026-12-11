import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY } from "./letter.ts";

const CONTROL = /[\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/;

function fail(code: number, message: string): never {
  console.error(message);
  process.exit(code);
}

function main(): void {
  const line = ENTRY.trim();
  if (line.length < 1 || line.length > 700) {
    fail(2, `entry must be 1-700 characters, got ${line.length}`);
  }
  if (CONTROL.test(line)) {
    fail(3, "entry contains a control character");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, line, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== line) {
    fail(4, "read-back mismatch");
  }
  process.stdout.write(back + "\n");
}

main();
