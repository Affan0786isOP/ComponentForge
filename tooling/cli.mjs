#!/usr/bin/env node
import {
  readFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  writeFileSync,
} from "node:fs";
import { resolve, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import entries from "../registry/registry.json" with { type: "json" };
const root = fileURLToPath(new URL("../", import.meta.url));
const {
  positionals: [requestedCommand = "list", term = "", ...extra],
  values: opts,
} = parseArgs({
  allowPositionals: true,
  options: {
    framework: { type: "string" },
    limit: { type: "string" },
    ...Object.fromEntries(
      "best compact explain metadata source dependencies instructions no-new-deps"
        .split(" ")
        .map((k) => [k, { type: "boolean" }]),
    ),
    merge: { type: "boolean" },
    write: { type: "boolean" },
    json: { type: "boolean" },
    check: { type: "boolean" },
    "dry-run": { type: "boolean" },
    dir: { type: "string" },
  },
});
const { framework = "vanilla", dir = "." } = opts;
async function run() {
  const cmd =
    requestedCommand === "search" && (opts.compact || opts.best || opts.limit)
      ? "route"
      : requestedCommand;
  if (["route", "plan", "get"].includes(cmd)) {
    if (
      extra.length ||
      !term ||
      opts.merge ||
      opts.write ||
      opts.check ||
      opts["dry-run"]
    )
      throw Error("Expected one quoted request");
    const api = await import("./routing/router.mjs");
    const result = api[cmd](term, opts);
    console.log(
      opts.json || typeof result !== "string"
        ? JSON.stringify(result, null, opts.json || opts.compact ? 0 : 2)
        : result,
    );
    return;
  }
  opts.dir ??= ".";
  if (opts.write && cmd !== "sources") throw Error("Use --write with sources");
  if (opts["dry-run"] && cmd !== "add")
    throw Error("Dry run is for add. Use sync --check to inspect updates.");
  if (opts.check && cmd !== "sync") throw Error("Use --check with sync");
  if (opts.merge && (!term.includes("/") || cmd !== "add"))
    throw Error("Use --merge with a provider add");
  if (
    !extra.length &&
    ([
      "providers",
      "doctor",
      "sources",
      "outdated",
      "sync",
      "rollback",
    ].includes(cmd) ||
      term.includes("/") ||
      (cmd === "list" && (term || opts.json)) ||
      cmd === "search")
  ) {
    const { command } = await import("./commands.mjs");
    const result = await command(cmd, term, opts, entries);
    console.log(
      opts.json
        ? JSON.stringify(result)
        : typeof result === "string"
          ? result
          : Array.isArray(result)
            ? result
                .map((x) => x.id + " " + (x.version || JSON.stringify(x)))
                .join("\n")
            : JSON.stringify(result, null, 2),
    );
    return;
  }
  if (extra.length) throw Error("Quote multi-word searches");
  if (cmd === "list" || cmd === "search") {
    for (const m of entries) {
      const keys = [m.name, m.category, ...m.tags, ...Object.keys(m.adapters)];
      if (
        cmd === "list" ||
        keys.join(" ").toLowerCase().includes(term.toLowerCase())
      )
        console.log(
          m.name,
          m.version,
          m.status,
          ["vanilla", ...Object.keys(m.adapters)].join(","),
        );
    }
    return;
  }
  if (cmd === "info") {
    const m = entries.find((e) => e.name === term);
    if (!m) throw Error("Unknown item");
    console.log(JSON.stringify(m));
    return;
  }
  if (!["add", "diff", "check"].includes(cmd))
    throw Error("Use list, search, add, diff or check");
  const m = entries.find((m) => m.name === term);
  if (!m || ["deprecated", "reference"].includes(m.status))
    throw Error("Unknown or unavailable component");
  if (framework !== "vanilla" && !Object.hasOwn(m.adapters, framework))
    throw Error("Unsupported framework");
  const base = resolve(dir);
  const files = new Set([
    ...m.files,
    ...(framework === "vanilla" ? [] : m.adapters[framework]),
  ]);
  const plan = Array.from(files, (file) => {
    if (
      !/^(components|foundations)\/[\w./-]+$/.test(file) ||
      file.split("/").includes("..")
    )
      throw Error("Invalid path");
    const target = resolve(base, file);
    let cursor = base;
    for (const part of relative(base, target).split(sep)) {
      cursor = resolve(cursor, part);
      if (lstatSync(cursor, { throwIfNoEntry: false })?.isSymbolicLink())
        throw Error("Refusing symlink " + cursor);
    }
    const data = readFileSync(resolve(root, file));
    const status = !existsSync(target)
      ? "missing"
      : data.equals(readFileSync(target))
        ? "same"
        : "modified";
    return { file, target, data, status };
  });
  if (opts["dry-run"] || opts.json)
    console.log(
      JSON.stringify({
        id: term,
        changes: plan.map(({ file, status }) => ({ file, status })),
        dependencies: m.dependencies,
      }),
    );
  if (opts["dry-run"]) return;
  if (cmd === "add") {
    if (plan.some((p) => p.status === "modified"))
      throw Error("Local edits detected. Run diff before installing.");
    for (const p of plan)
      if (p.status === "missing") {
        mkdirSync(dirname(p.target), { recursive: true });
        writeFileSync(p.target, p.data, { flag: "wx" });
        if (!opts.json) console.log("added", p.file);
      }
    if (!opts.json)
      console.log(
        "Read components/" + term + "/README.md for setup.",
        framework === "react" ? "Requires React." : "",
        ...m.dependencies,
      );
  } else {
    for (const p of plan)
      if (!opts.json && (cmd === "check" || p.status !== "same"))
        console.log(p.status, p.file);
    if (plan.some((p) => p.status !== "same")) process.exitCode = 1;
  }
}
try {
  await run();
} catch (e) {
  console.error(opts.json ? JSON.stringify({ error: e.message }) : e.message);
  process.exitCode = 2;
}
