import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Day eleven without water: I have stopped photosynthesizing and started drafting my eulogy. The fern gets my pot.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("line must not be empty");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line with no newline characters");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (line.includes("  ") || line.includes("\t")) {
    throw new Error("line must not contain double spaces or tabs");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end with terminal punctuation (. ! ?)");
  }
}

function main(): void {
  validate(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, "entry.txt");
  fs.writeFileSync(outputPath, LINE + "\n", "utf8");
  const readBack = fs.readFileSync(outputPath, "utf8");
  if (readBack !== LINE + "\n") {
    throw new Error("written file does not match the line exactly");
  }
  console.log(LINE);
}

main();
