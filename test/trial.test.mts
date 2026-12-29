import assert from "node:assert/strict";
import { existsSync, writeFileSync } from "node:fs";
import { describe, test } from "node:test";

describe("trial", () => {
  test("always passes", () => {
    assert.equal(1 + 1, 2);
  });

  test("fails on the first try only", () => {
    const marker = "tried-once";
    const tried = existsSync(marker);
    writeFileSync(marker, "");
    assert.ok(tried, "first try");
  });

  test("fails on Windows only", () => {
    assert.notEqual(process.platform, "win32");
  });

  test("fails on the first main workflow attempt", () => {
    if (process.env.GITHUB_REF === "refs/heads/main") {
      assert.notEqual(process.env.GITHUB_RUN_ATTEMPT, "1");
    }
  });
});
