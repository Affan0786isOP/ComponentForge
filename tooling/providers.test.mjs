import { test } from "node:test";
import assert from "node:assert/strict";
import { providers, load, lock, read, sources, sync } from "./store.mjs";
import { resolveItem } from "./resolve.mjs";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
function fixture(t, deps = {}) {
  const dir = fs.mkdtempSync(join(tmpdir(), "cf-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.writeFileSync(
    join(dir, "package.json"),
    JSON.stringify({
      dependencies: { react: "19.3.1", "react-dom": "19.3.1", ...deps },
    }),
  );
  return dir;
}
for (const p of providers)
  test("provider " + p.id, async (t) => {
    const data = load(p);
    assert.equal(data.version, lock[p.id].version);
    assert.equal(
      data.license.replaceAll("\r\n", "\n"),
      read("licenses/" + p.id + ".txt"),
    );
    assert.deepEqual(await sync([p], false, false, load), []);
    const dir = fixture(t);
    for (const item of p.items) {
      const plan = resolveItem(p, item, dir);
      assert.deepEqual(plan.conflicts, []);
      assert.ok(plan.install.length);
      assert.ok(!fs.existsSync(join(dir, "components")));
      assert.throws(() => resolveItem(p, "../escape", dir));
    }
  });
test("reject license drift and interruption before writes", async () => {
  const before = read("registry/upstream.lock.json");
  await assert.rejects(
    sync(providers, true, false, (p) => ({ ...load(p), license: "changed" })),
    /License/,
  );
  await assert.rejects(
    sync(providers, true, false, (p) => {
      if (p.id === "lucide") throw Error("interruption");
      return { ...load(p), version: "new" };
    }),
    /interruption/,
  );
  assert.equal(read("registry/upstream.lock.json"), before);
  assert.equal(read("SOURCES.md"), sources());
});
test("selective install, override conflicts and local edits", (t) => {
  const p = providers.find((x) => x.id === "motion");
  const dir = fixture(t, load(p).dependencies);
  assert.throws(
    () =>
      resolveItem(p, "fade-up", dir, true, {
        "motion/fade-up": [
          { file: "fade-up.tsx", find: "absent", replace: "x" },
        ],
      }),
    /Override/,
  );
  const plan = resolveItem(p, "fade-up", dir, true);
  assert.deepEqual(plan.install, []);
  const path = join(dir, plan.changes[0].path);
  fs.writeFileSync(path, "mine");
  assert.throws(() => resolveItem(p, "fade-up", dir, true));
  assert.equal(fs.readFileSync(path, "utf8"), "mine");
  assert.ok(
    resolveItem(p, "fade-up", fixture(t, { "framer-motion": "15.0.3" }))
      .conflicts.length,
  );
  assert.ok(
    resolveItem(p, "fade-up", fixture(t, { motion: "7.0.0" })).conflicts.length,
  );
});
test("CLI JSON success and failure", (t) => {
  const dir = fixture(t);
  for (const args of [
    "providers",
    "doctor",
    "sources",
    "list shadcn",
    "info shadcn/button",
    "search chart",
    "add lucide/arrow-right --dry-run",
    "diff shadcn/dialog",
    "info missing/id",
    "sync missing",
    "outdated missing",
    "rollback missing",
    "list missing",
    "add motion/unknown",
  ]) {
    const r = spawnSync(
      process.execPath,
      ["tooling/cli.mjs", ...args.split(" "), "--json", "--dir", dir],
      { encoding: "utf8" },
    );
    assert.equal(
      r.status,
      /missing|unknown/.test(args) ? 2 : args.startsWith("diff") ? 1 : 0,
      args + r.stderr,
    );
    JSON.parse(r.stdout || r.stderr);
  }
});

test("restore a verified snapshot and reject a corrupted rollback target", async (t) => {
  const dir = fs.mkdtempSync(".cf-rollback-");
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.cpSync("registry", join(dir, "registry"), { recursive: true });
  fs.mkdirSync(join(dir, "tooling"));
  for (const file of ["store.mjs", "fetch.mjs", "validate.mjs"])
    fs.copyFileSync(join("tooling", file), join(dir, "tooling", file));
  const store = await import("../" + dir + "/tooling/store.mjs");
  const p = store.providers.find((x) => x.id === "motion");
  const before = store.load(p);
  const fake = {
    ...before,
    version: "99.0.0",
    dependencies: { motion: "99.0.0" },
  };
  let transient = 0;
  const rename = fs.renameSync;
  t.mock.method(fs, "renameSync", (from, to) => {
    if (to.endsWith("SOURCES.md") && transient++ === 0)
      throw Object.assign(Error("busy"), { code: "EPERM" });
    return rename(from, to);
  });
  await store.sync([p], true, false, () => fake);
  assert.equal(transient, 2);
  assert.equal(store.load(p).version, "99.0.0");
  await store.sync([p], true, true);
  assert.deepEqual(store.load(p), before);
  const pin = store.read("registry/upstream.lock.json");
  fs.appendFileSync(
    join(
      dir,
      "registry",
      "indexes",
      "motion-" + store.lock.motion.previous + ".json",
    ),
    "x",
  );
  await assert.rejects(store.sync([p], true, true), /Integrity/);
  assert.equal(store.read("registry/upstream.lock.json"), pin);
});

import { reconcile } from "./merge.mjs";
import { candidate, hash } from "./fetch.mjs";
import { adapter } from "./provider.mjs";
test("three-way updates combine independent changes and refuse overlaps", () => {
  assert.equal(reconcile("a\nb\nc", "mine\nb\nc", "a\nb\nnew"), "mine\nb\nnew");
  assert.equal(reconcile("a", "mine", "other"), null);
  assert.equal(reconcile(undefined, "mine", "new"), null);
});
test("all provider adapters expose verified catalog entries", () => {
  for (const p of providers) {
    const a = adapter(p);
    assert.equal(a.validate(), true);
    assert.ok(
      a.search(p.items[0]).some((x) => x.id === p.id + "/" + p.items[0]),
    );
  }
});
test("reject registry scripts, malformed responses and invalid archives", async (t) => {
  const real = global.fetch;
  const auth = process.env.CF_USE_GH;
  delete process.env.CF_USE_GH;
  t.after(() => {
    global.fetch = real;
    if (auth) process.env.CF_USE_GH = auth;
  });
  let value;
  global.fetch = async (url) =>
    url.includes("github.com")
      ? Response.json({ content: "bGlj", license: { spdx_id: "MIT" } })
      : url.endsWith(".tgz")
        ? new Response("tampered")
        : Response.json(value);
  for (const extra of [
    { scripts: ["install"] },
    { files: [] },
    { files: [{ path: "a.ts", content: 'eval("x")' }] },
    { name: "wrong" },
  ]) {
    value = {
      name: "button",
      files: [{ path: "a.ts", content: "export {}" }],
      ...extra,
    };
    await assert.rejects(candidate(providers[0]));
  }
  value = {
    version: "1.0.0",
    name: "lucide-react",
    dist: { tarball: "https://registry.npmjs.org/pkg.tgz", integrity: "wrong" },
  };
  await assert.rejects(candidate(providers[1]), /integrity/);
  value.deprecated = true;
  await assert.rejects(candidate(providers[1]));
});
test("interrupted publication restores sources from the previous verified lock", async (t) => {
  const dir = fs.mkdtempSync(".cf-rollback-");
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.cpSync("registry", join(dir, "registry"), { recursive: true });
  fs.mkdirSync(join(dir, "tooling"));
  for (const file of ["store.mjs", "fetch.mjs", "validate.mjs"])
    fs.copyFileSync(join("tooling", file), join(dir, "tooling", file));
  fs.writeFileSync(
    join(dir, "registry/.sync-transaction"),
    JSON.stringify({
      pid: 99999999,
      old: hash(read("registry/upstream.lock.json")),
      previous: sources(),
    }),
  );
  fs.writeFileSync(join(dir, "SOURCES.md"), "incomplete");
  const store = await import("../" + dir + "/tooling/store.mjs");
  assert.equal(store.read("SOURCES.md"), sources());
  assert.ok(!fs.existsSync(join(dir, "registry/.sync-transaction")));
});

test("provider refresh preserves a nonoverlapping host edit and rejects overlapping changes", async (t) => {
  const dir = fs.mkdtempSync(".cf-rollback-");
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.cpSync("registry", join(dir, "registry"), { recursive: true });
  fs.mkdirSync(join(dir, "tooling"));
  for (const file of [
    "store.mjs",
    "fetch.mjs",
    "validate.mjs",
    "resolve.mjs",
    "merge.mjs",
  ])
    fs.copyFileSync(join("tooling", file), join(dir, "tooling", file));
  const store = await import("../" + dir + "/tooling/store.mjs");
  const { resolveItem: install } = await import(
    "../" + dir + "/tooling/resolve.mjs"
  );
  const p = store.providers.find((x) => x.id === "shadcn");
  const host = fixture(t, p.requires);
  install(p, "button", host, true);
  const path = join(host, "components/forge/shadcn/button/button.tsx");
  const before = fs.readFileSync(path, "utf8");
  fs.writeFileSync(path, "// host edit\n" + before);
  const revision = store.load(p);
  revision.files["button.tsx"] += "\n// upstream edit";
  revision.version = hash(JSON.stringify(revision.files));
  await store.sync([p], true, false, () => revision);
  assert.throws(() => install(p, "button", host, true));
  const plan = install(p, "button", host, false, {}, true);
  assert.ok(plan.changes.some((x) => x.status === "merged"));
  assert.equal(fs.readFileSync(path, "utf8"), "// host edit\n" + before);
  install(p, "button", host, true, {}, true);
  assert.equal(
    fs.readFileSync(path, "utf8"),
    "// host edit\n" + before + "\n// upstream edit",
  );
  fs.writeFileSync(
    path,
    fs.readFileSync(path, "utf8").replace("// upstream edit", "// local line"),
  );
  revision.files["button.tsx"] = revision.files["button.tsx"].replace(
    "// upstream edit",
    "// revised upstream",
  );
  revision.version = hash(JSON.stringify(revision.files));
  await store.sync([p], true, false, () => revision);
  assert.throws(() => install(p, "button", host, true, {}, true));
  assert.match(fs.readFileSync(path, "utf8"), /local line/);
});
