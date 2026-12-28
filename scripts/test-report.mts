import { spawnSync } from "node:child_process";

const attempt = process.argv[2];
if (!attempt) throw new Error("name the attempt");
const result = spawnSync(process.execPath, ["--test", "--test-reporter=junit", `--test-reporter-destination=report-${attempt}.xml`, "test/trial.test.mts"], { stdio: "inherit", windowsHide: true });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
