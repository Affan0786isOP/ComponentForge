import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { posix } from "node:path";
import ts from "typescript";
import { providers, load, lock, read, sources } from "./store.mjs";
import { get } from "./routing/router.mjs";
import { journeys, links } from "./navigation/journeys.mjs";
import { pageSize } from "./navigation/icons.mjs";
import { render } from "./navigation/build.mjs";
import approved from "./previews/approved.json" with { type: "json" };
import originals from "../registry/registry.json" with { type: "json" };
import rules from "../registry/routing.json" with { type: "json" };

const paths = (glob) => fs.globSync(glob).map((x) => x.replaceAll("\\", "/"));
const pages = paths([
  "*.md",
  "docs/**/*.md",
  "navigation/**/*.md",
  "distribution/**/*.md",
  "components/**/*.md",
  "foundations/**/*.md",
  "sources/**/*.md",
]);
const targets = (file) => links(file, read(file)).map((x) => x.path);
const guide = (id) => "navigation/components/" + id + ".md";
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[^\p{L}\p{N}_ -]/gu, "")
    .replaceAll(" ", "-");

test("published Markdown paths and anchors resolve with exact spelling", () => {
  const names = new Map();
  for (const file of pages) {
    for (const { path, anchor } of links(file, read(file))) {
      assert(
        !path.startsWith("../") && !path.startsWith("/"),
        file + " -> " + path,
      );
      let dir = ".";
      for (const part of path.split("/").filter(Boolean)) {
        if (!names.has(dir)) names.set(dir, new Set(fs.readdirSync(dir)));
        assert(names.get(dir).has(part), file + " -> " + path);
        dir = posix.join(dir, part);
      }
      if (anchor) {
        const anchors = [...read(path).matchAll(/^#+ (.+)$/gm)].map((m) =>
          slug(m[1]),
        );
        assert(anchors.includes(anchor), file + " -> " + path + "#" + anchor);
      }
    }
  }
  const removed = [
    "AGENTS",
    "CLAUDE",
    "GEMINI",
    ".github/copilot-instructions",
  ].map((stem) => stem + ".md");
  for (const file of [...pages, "public/llms.txt"])
    for (const old of removed)
      assert(
        !fs.existsSync(old) && !read(file).includes(posix.basename(old)),
        file,
      );
});

test("all guides are reachable, pinned and backed by actual entries", () => {
  const seen = new Set(["ROUTING.md"]);
  for (const path of seen)
    for (const next of targets(path))
      if (next.startsWith("navigation/") && next.endsWith(".md"))
        seen.add(next);
  for (const file of paths("navigation/**/*.md")) assert(seen.has(file), file);
  assert.equal(providers.length, 19);
  assert.equal(paths("navigation/categories/*.md").length, 15);
  assert.equal(paths("navigation/compatibility/*.md").length, 8);
  assert.equal(paths("navigation/recipes/*.md").length, 11);
  assert.equal(read("SOURCES.md"), sources());
  for (const excluded of [
    "saad-portfolio",
    "affan-portfolio-v3",
    "liquid-glass",
  ])
    assert(!sources().toLowerCase().includes(excluded));
  const ids = new Set();
  for (const m of originals.filter(
    (x) => !["reference", "deprecated"].includes(x.status),
  )) {
    ids.add(m.name);
    const files = targets(guide(m.name));
    for (const file of [...m.files, ...Object.values(m.adapters).flat()])
      assert(files.includes(file), file);
  }
  for (const p of providers) {
    const d = load(p);
    const file = "navigation/providers/" + p.id + ".md";
    assert(targets("ROUTING.md").includes(file), file);
    for (const value of [
      p.repo,
      lock[p.id].key,
      d.version,
      "../../licenses/" + p.id + ".txt",
    ])
      assert(read(file).includes(value), file);
    for (const item of d.items) {
      const id = p.id + "/" + item;
      assert(!ids.has(id), id);
      ids.add(id);
      if (p.method === "icons") continue;
      assert(targets(file).includes(guide(id)), id);
      const text = read(guide(id));
      for (const [pkg, v] of Object.entries(get(id).required))
        assert(text.includes(pkg + "@" + v), id);
      const dir = "distribution/" + id + "/";
      if (approved[p.id] !== lock[p.id].key) {
        assert(
          text.includes("Pending review") && !text.includes("distribution/"),
        );
        assert.equal(paths(dir + "**/*.*").length, 0);
        continue;
      }
      const files = get(id, { source: true });
      const refs = targets(guide(id));
      if (refs.includes(dir + "FILES.md"))
        refs.push(...targets(dir + "FILES.md"));
      for (const [path, src] of Object.entries(files)) {
        assert(refs.includes(dir + path), dir + path);
        assert.equal(fs.readFileSync(dir + path, "utf8"), src, dir + path);
        if (!/\.tsx?$/.test(path)) continue;
        for (const { fileName } of ts.preProcessFile(src, true, true)
          .importedFiles) {
          if (!fileName.startsWith(".")) {
            const pkg = fileName
              .split("/")
              .slice(0, fileName.startsWith("@") ? 2 : 1)
              .join("/");
            assert(
              ["react", "react-dom"].includes(pkg) || get(id).required[pkg],
              id + " " + fileName,
            );
            continue;
          }
          const stem = posix.join(posix.dirname(path), fileName);
          assert(
            [".tsx", ".ts", "/index.ts", "/index.tsx"].some(
              (ext) => files[stem + ext],
            ),
            path + " -> " + fileName,
          );
        }
      }
    }
  }
  for (const route of rules)
    for (const id of route.ids) assert(ids.has(id), id);
  assert.equal(
    ids.size,
    originals.filter((x) => !["reference", "deprecated"].includes(x.status))
      .length + providers.reduce((n, p) => n + load(p).items.length, 0),
  );
});

test("each icon has one bounded page, exact export, package and notice", () => {
  for (const p of providers.filter((x) => x.method === "icons")) {
    const d = load(p);
    const seen = new Set();
    for (const file of paths("navigation/icons/" + p.id + "/*.md")) {
      assert(targets(file).includes("licenses/" + p.id + ".txt"));
      const rows = read(file)
        .split("\n")
        .filter((row) => row.startsWith("| " + p.id + "/"));
      assert(rows.length > 0 && rows.length <= pageSize);
      for (const row of rows) {
        const name = row.split(" | ")[0].split("/")[1];
        const symbol = d.symbols[name];
        assert(symbol && !seen.has(name), row);
        seen.add(name);
        const value =
          approved[p.id] === lock[p.id].key
            ? `import { ${symbol} } from "${p.pkg}";`
            : symbol;
        assert.equal(row, `| ${p.id}/${name} | \`${value}\` |`);
      }
    }
    assert.deepEqual([...seen].sort(), d.items.toSorted());
  }
});

test("unapproved revisions expose neither source nor icon imports", () => {
  const output = render({ approvals: {} });
  for (const [path, text] of output) {
    assert(!path.startsWith("distribution/"));
    if (/^navigation\/(icons|components)\/[^/]+\//.test(path))
      assert(
        text.includes("Pending review") &&
          !text.includes("import {") &&
          !text.includes("distribution/"),
        path,
      );
  }
});

test("GitHub-only and offline journeys stay within read limits", () => {
  const offline = journeys();
  const published = new Map(
    pages.map((file) => ["https://example.org/tree/main/" + file, read(file)]),
  );
  const remote = journeys((file) => {
    const url = new URL(file, "https://example.org/tree/main/");
    assert(published.has(url.href), file);
    return published.get(url.href);
  });
  assert.deepEqual(offline, remote);
  assert(offline.length >= 50);
});

test("project-derived snapshots and components remain removed", () => {
  for (const path of ["sources/saad-portfolio", "sources/affan-portfolio-v3", "components/glass-navbar", "components/theme-switcher", "components/ui/theme-switcher.tsx"]) assert(!fs.existsSync(path), path);
  assert(originals.some(m => m.name === "animated-icons"));
  assert(!originals.some(m => ["glass-navbar", "theme-switcher"].includes(m.name)));
});
