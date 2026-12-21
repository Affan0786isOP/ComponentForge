import test from "node:test";
import assert from "node:assert/strict";
import { prepareUpdate } from "./update-pr.mjs";
const report = [
  {
    id: "motion",
    from: "1.0.0",
    to: "2.0.0",
    breaking: true,
    release: "https://github.com/motiondivision/motion/releases",
    license: "MIT",
    dependencies: { motion: "2.0.0" },
    files: [],
  },
];
for (const count of [0, 1, 2])
  test("update PR handling with " + count + " active PRs", () => {
    const calls = [];
    function run(cmd, args) {
      calls.push([cmd, ...args]);
      if (args[0] === "pr" && args[1] === "list")
        return JSON.stringify(Array(count).fill({ number: 17 }));
      return "";
    }
    if (count === 2) {
      assert.throws(() => prepareUpdate(report, run));
      assert.equal(calls.length, 1);
      return;
    }
    assert.equal(prepareUpdate(report, run), count ? "updated" : "created");
    assert.ok(!calls.flat().includes("merge"));
    const stage = calls.find(([cmd, op]) => cmd === "git" && op === "add");
    for (const path of [
      "SOURCES.md",
      "ROUTING.md",
      "navigation",
      "distribution",
    ])
      assert.ok(stage.includes(path));
    assert.deepEqual(calls.at(-1).slice(0, 3), [
      "gh",
      "pr",
      count ? "edit" : "create",
    ]);
    assert.match(calls.at(-1).at(-1), /License unchanged/);
  });
test("no changes do not touch a branch", () =>
  assert.equal(
    prepareUpdate([], () => assert.fail()),
    "unchanged",
  ));
