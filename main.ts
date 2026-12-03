import * as fs from "node:fs";

// One Emoji for Your Wallet Today — entry: exactly one emoji, 🥶 (cold face,
// U+1F976), plus a trailing newline. No words, no letters, no numbers, no
// second emoji. Gate: /output/entry.txt is UTF-8 text of 1-280 characters.
// Deterministic: one fixed string literal, no clock reads, no network.
// The emoji is 1 character (4 bytes UTF-8); the file is 5 bytes total.
const EMOJI = "🥶";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
// Clean stale output from previous runs (never the /output dir itself).
for (const name of ["entry.txt", "dossier.json"]) {
  fs.rmSync(`${outDir}/${name}`, { force: true });
}
for (const sub of ["game", "screenshots"]) {
  fs.rmSync(`${outDir}/${sub}`, { recursive: true, force: true });
}
fs.writeFileSync(`${outDir}/entry.txt`, EMOJI + "\n", "utf8");
