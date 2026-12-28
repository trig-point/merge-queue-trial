import { readFileSync, readdirSync } from "node:fs";

const marker = process.argv[2];
if (!marker) throw new Error("name the marker to look for");
const files = readdirSync("parts");
if (files.length === 0) throw new Error("parts is empty");
const bad = files.filter((file) => readFileSync(`parts/${file}`, "utf8").includes(marker));
if (bad.length > 0) {
  console.error(`${marker} in: ${bad.join(", ")}`);
  process.exit(1);
}
console.log(`no ${marker} in ${files.length} files`);
