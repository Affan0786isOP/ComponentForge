import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { route, get, plan } from "./routing/router.mjs";
import rules from "../registry/routing.json" with { type: "json" };
import { providers } from "./store.mjs";
test("labeled intent regression set", () => {
  let total = 0,
    first = 0,
    three = 0,
    max = 0;
  const failures = new Set();
  for (const row of fs
    .readFileSync("tests/routing/cases.txt", "utf8")
    .trim()
    .split(/\r?\n/)) {
    const [label, ...cases] = row.split("|");
    for (const sample of cases)
      for (const prompt of [
        sample,
        "Please find " + sample,
        "I need " + sample + " for my app",
        "Show me " + sample,
      ]) {
        const result = route(prompt);
        max = Math.max(max, Buffer.byteLength(JSON.stringify(result)));
        const ids = result.matches.map((m) => m.id);
        if (!ids.length) ids.push("no_match");
        total++;
        if (ids[0] === label) first++;
        else failures.add(sample + " => " + ids[0]);
        if (ids.slice(0, 3).includes(label)) three++;
      }
  }
  console.log({ total, first, three, max, failures: [...failures] });
  assert(
    total >= 300 &&
      first / total >= 0.95 &&
      three / total >= 0.99 &&
      max < 1000,
  );
});
test("all aliases, provider coverage and verified IDs", () => {
  let count = 0;
  for (const rule of rules)
    for (const a of rule.aliases) {
      const q = rule.category === "icons" ? a + " arrow right" : a;
      assert.equal(route(q).matches[0]?.id, rule.ids[0], q);
      count++;
    }
  assert(count >= 150);
  for (const p of providers) {
    const id = p.id + "/" + p.items[0];
    assert.equal(route(id).matches[0].id, id);
    assert(get(id, { source: true })["LICENSE.txt"]);
  }
});
test("constraints and exact retrieval", () => {
  for (const q of [
    "lucide/not-real-123",
    "radix button",
    "unknown/widget",
    "../bad",
    "dialog without shadcn and radix",
  ])
    assert.equal(route(q).status, "no_match", q);
  assert.equal(route("carosuel").matches[0].id, "embla/carousel");
  assert.equal(route("chart", { framework: "vanilla" }).status, "no_match");
  assert.equal(route("chart", { framework: "astro" }).status, "no_match");
  assert.equal(
    route("chart icon").matches.every((m) => m.id.includes("chart")),
    true,
  );
  assert.equal(route("chart without bklit").matches.length, 1);
  assert.equal(route("chart", { best: true }).matches.length, 1);
  assert.throws(() => get("invalid/path"));
  assert.throws(() => route("chart", { limit: 999 }));
  const r = plan("animated chart, drag and drop, toast, toast and date picker");
  assert.deepEqual(r.ids, [
    "bklit/line-chart",
    "dndkit/dnd-context",
    "sonner/toaster",
  ]);
  assert.equal(r.unmatched.length, 1);
});
test("host checks stay read only", (t) => {
  const dir = fs.mkdtempSync(join(tmpdir(), "cf-route-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "package.json");
  const app = (dependencies) =>
    fs.writeFileSync(file, JSON.stringify({ dependencies }));
  app({ react: "19.3.1", "react-dom": "19.3.1" });
  assert.equal(route("toast", { dir, "no-new-deps": true }).status, "no_match");
  assert.equal(route("toast", { dir }).status, "match");
  app({ react: "17.0.0" });
  assert.equal(route("toast", { dir }).status, "no_match");
  assert.deepEqual(fs.readdirSync(dir), ["package.json"]);
});
test("explicit exclusions, constrained frameworks and missing variants", () => {
  assert.equal(route("pie chart").status, "no_match");
  assert.equal(
    route("animated chart without icons").matches[0].id,
    "bklit/line-chart",
  );
  assert.equal(route("dialog for Vue").status, "no_match");
  assert.equal(route("animated button").warnings.length, 1);
  assert.equal(route("button", { framework: "astro" }).status, "no_match");
  assert.equal(
    route("lucide/arrow-right", { compact: true }).matches[0].version,
    undefined,
  );
  assert.equal(
    route("Lucide home icon").matches.every((x) => x.id.startsWith("lucide/")),
    true,
  );
});

test("removed components are unavailable", () => {
  for (const id of ["glass-navbar", "theme-switcher"]) {
    assert.throws(() => get(id));
    assert.equal(route(id).status, "no_match");
  }
});
