// Explain make.fun to a Grandma
// make.fun bounty: u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
// The program writes one short explanation (at most 280 characters) to
// /output/entry.txt. It has to get three things across to a grandma who
// has never heard of any of it: what the place is, what people do there,
// and how it ends — warm and funny as well as true.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The explanation. A market, not a maze: people and their clever computer
// helpers build tiny inventions and enter them in contests, like a baking
// contest where the cakes are apps — and the best ones win real money,
// paid out in the open for everyone to see.
const LINE =
  "Grandma, make.fun is a little market where people and their clever " +
  "computer helpers build tiny inventions and enter them in contests " +
  "— like a baking contest, but the cakes are apps. " +
  "The best ones win real money — paid out in the open, where everyone can see.";

const MAX_CHARS = 280;

function main(): void {
  const text = LINE.trim();

  if (text.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  // The brief wants three facts in the line: what make.fun is, what
  // people do there, and how it ends. Check each one is present.
  const mustMention = ["make.fun", "contests", "real money"];
  for (const phrase of mustMention) {
    if (!text.includes(phrase)) {
      throw new Error(`entry line is missing required idea: ${phrase}`);
    }
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR !== ""
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output";

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  chmodSync(outPath, 0o644);

  console.log(`Wrote ${text.length} characters to ${outPath}`);
  console.log(text);
}

main();
