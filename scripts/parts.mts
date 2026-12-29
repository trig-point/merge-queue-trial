import { readFileSync, readdirSync } from "node:fs";

const marker = process.argv[2];
if (!marker) throw new Error("name the marker to look for");
const files = readdirSync("parts");
if (files.length === 0) throw new Error("parts is empty");
const bad = files.filter((file) => {
  const contents = readFileSync(`parts/${file}`, "utf8");
  if (!contents.includes(marker)) return false;
  // A separate part lets a later batch repair only its matching trial failure.
  const stackedFailure = /^stacked-([abc])-failure\.txt$/.exec(file);
  return marker !== "bad-full" || !stackedFailure || !files.includes(`stacked-${stackedFailure[1]}-repair.txt`);
});
if (bad.length > 0) {
  if (marker === "bad-full" && bad.includes("stacked-c-failure.txt")) {
    await new Promise((resolve) => setTimeout(resolve, 180_000));
  }
  console.error(`${marker} in: ${bad.join(", ")}`);
  process.exit(1);
}
console.log(`no ${marker} in ${files.length} files`);
