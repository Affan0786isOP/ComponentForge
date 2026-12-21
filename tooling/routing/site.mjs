import fs from "node:fs";
import { dirname, resolve } from "node:path";
import rules from "../../registry/routing.json" with { type: "json" };
import originals from "../../registry/registry.json" with { type: "json" };
import approved from "../previews/approved.json" with { type: "json" };
import { providers, load, lock, renameWithRetry } from "../store.mjs";
import { get } from "./router.mjs";
const base = resolve("public/api/v1");
const dir = base + ".stage";
fs.rmSync(dir, { force: true, recursive: true });
function put(path, value) {
  const output = resolve(dir, path);
  if (!output.startsWith(dir + "/") && !output.startsWith(dir + "\\"))
    throw Error("Invalid endpoint");
  fs.mkdirSync(dirname(output), { recursive: true });
  fs.writeFileSync(
    output,
    typeof value === "string" ? value : JSON.stringify(value),
  );
}
const groups = {};
for (const r of rules) {
  for (const id of r.ids) get(id);
  (groups[r.category] ??= []).push(r);
}
for (const [name, items] of Object.entries(groups))
  put("categories/" + name + ".json", items);
put(
  "routes.json",
  Object.entries(groups).map(([category, items]) => ({
    category,
    examples: items.map((x) => x.aliases[0]),
    path: "categories/" + category + ".json",
  })),
);
put("versions.json", lock);
put(
  "providers.json",
  providers.map(({ id, category, docs }) => ({ id, category, docs })),
);
let count = 0;
function writeEntry(id, allowed) {
  if (!/^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(id)) throw Error("Invalid ID");
  const meta = get(id);
  const stem = "components/" + id;
  const source = allowed ? "/api/v1/" + stem + "/source.json" : null;
  put(stem + ".json", { ...meta, source });
  put(
    stem + ".md",
    [
      "# " + id,
      "Revision " + (meta.revision || meta.version),
      "Supports " + meta.frameworks.join(", "),
      get(id, { instructions: true }),
      source ? "[Reviewed source](" + source + ")" : "Source pending review.",
    ].join("\n\n"),
  );
  if (allowed) put(stem + "/source.json", get(id, { source: true }));
  count++;
}
for (const p of providers) {
  const items = load(p).items;
  const buckets = {};
  for (const item of items) {
    writeEntry(p.id + "/" + item, approved[p.id] === lock[p.id].key);
    (buckets[item[0]] ??= []).push(item);
  }
  if (p.method === "icons")
    for (const [letter, names] of Object.entries(buckets))
      put("providers/" + p.id + "/" + letter + ".json", names);
  put("providers/" + p.id + ".json", {
    id: p.id,
    docs: p.docs,
    category: p.category,
    count: items.length,
    ...(p.method === "icons"
      ? { byInitial: "providers/" + p.id + "/{initial}.json" }
      : { items }),
  });
}
for (const m of originals)
  if (!["deprecated", "reference"].includes(m.status)) writeEntry(m.name, true);
fs.rmSync(base, { recursive: true, force: true });
renameWithRetry(dir, base);
console.log("Generated agent endpoints for", count, "entries");
