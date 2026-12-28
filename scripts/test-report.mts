import { spawnSync } from "node:child_process";
import { copyFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

// Linux sends the wrapped report and the other systems Node's own, to compare the two.
const [, , attempt, system = process.platform] = process.argv;
if (!attempt) throw new Error("name the attempt");
const report = `report-${attempt}.xml`;
const wrappedFolder = join(process.cwd(), "wrapped", attempt);
const wrapped = system === "linux";
const reporters = wrapped
  ? ["--test-reporter=spec", "--test-reporter-destination=stdout", "--test-reporter=./scripts/test-file-junit.mts", "--test-reporter-destination=stdout"]
  : ["--test-reporter=junit", `--test-reporter-destination=${report}`];
rmSync(wrappedFolder, { recursive: true, force: true });
const result = spawnSync(process.execPath, ["--test", ...reporters, "test/trial.test.mts"], { stdio: "inherit", env: { ...process.env, RUNNER_TEMP: wrappedFolder }, windowsHide: true });
if (result.error) throw result.error;
if (wrapped) {
  const folder = join(wrappedFolder, "test-reports");
  const files = readdirSync(folder);
  if (files.length !== 1) throw new Error(`expected one report in ${folder}, found ${String(files.length)}`);
  copyFileSync(join(folder, files[0]), report);
}
process.exit(result.status ?? 1);
