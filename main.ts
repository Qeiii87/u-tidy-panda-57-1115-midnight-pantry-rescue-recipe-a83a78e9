import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const cardUrl = new URL("./card.txt", import.meta.url);
const card = readFileSync(cardUrl, "utf8").trimEnd() + "\n";

if (card.length < 600 || card.length > 950) {
  throw new Error(`recipe card must be 600-950 characters, got ${card.length}`);
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, card, "utf8");
console.log(`wrote ${card.length} characters to ${outputPath}`);
