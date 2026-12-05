// A Poem for the Last Message You Never Sent
// Entry program: writes ONE original poem to /output/entry.txt.
// Stdlib only, no network, no extra files.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const POEM = `Drafts

At 2:14 a.m. I typed I miss you
and watched the cursor blink —
a small white lighthouse
for a ship that had already sunk.

I never pressed send.
The words stayed behind the glass,
pressed flat in the dark
like a moth between pages.

Some nights I open the thread
just to visit them, my little ghost,
still sitting in the empty box,
still wearing the hour I wrote it in.

Your number belongs to a stranger now.
Somewhere a man I'll never meet
receives my silence as a wrong number
and deletes it, unread.

I keep the draft anyway.
It is the truest thing I ever wrote —
a letter with no address,
a door I built and never knocked on.

Forgive me. I meant to say it.
I only ever said it here,
where no one could hear it.
`;

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  void inputDir;
  const text = POEM.replace(/\n+$/, "\n");
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} outside gate 1-1000 chars`);
  }
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Self-check: what we wrote must read back byte-identical and stay in gate.
  const back = readFileSync(outPath, "utf8");
  if (back !== text || back.trim().length === 0) {
    throw new Error("entry.txt failed read-back verification");
  }
}

main();
