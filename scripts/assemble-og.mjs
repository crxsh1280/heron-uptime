// Builds public/og.png (the share image) from the base64 parts in assets/og/.
// Runs automatically before "npm run build" through the "prebuild" script.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const partsDir = join(root, "assets", "og");
const parts = readdirSync(partsDir)
  .filter((name) => name.endsWith(".txt"))
  .sort();

const base64 = parts
  .map((name) => readFileSync(join(partsDir, name), "utf8").trim())
  .join("");

writeFileSync(join(root, "public", "og.png"), Buffer.from(base64, "base64"));
console.log(`Wrote public/og.png from ${parts.length} parts`);
