import assert from "node:assert/strict";
import fs from "node:fs";
import { providers, load, lock } from "../store.mjs";
import originals from "../../registry/registry.json" with { type: "json" };
import approved from "../previews/approved.json" with { type: "json" };
const read = (p) => fs.readFileSync("dist/api/v1/" + p, "utf8");
const json = (p) => JSON.parse(read(p));
for (const r of json("routes.json")) assert(json(r.path).length);
assert.equal(json("providers.json").length, providers.length);
let count = 0;
function verify(id, revision, allowed) {
  const prefix = "components/" + id;
  const data = json(prefix + ".json");
  assert.equal(data.id, id);
  assert.equal(data.revision || data.version, revision);
  assert(read(prefix + ".md").includes(id));
  if (allowed) {
    assert.equal(data.source, "/api/v1/" + prefix + "/source.json");
    assert(Object.keys(json(prefix + "/source.json")).length > 0);
  } else assert.equal(data.source, null);
  count++;
}
for (const p of providers) {
  const index = json("providers/" + p.id + ".json");
  const items = load(p).items;
  assert.equal(index.count, items.length);
  for (const item of items) {
    if (index.byInitial)
      assert(
        json(index.byInitial.replace("{initial}", item[0])).includes(item),
      );
    else assert(index.items.includes(item));
    verify(
      p.id + "/" + item,
      lock[p.id].key,
      approved[p.id] === lock[p.id].key,
    );
  }
}
for (const m of originals)
  if (!["deprecated", "reference"].includes(m.status))
    verify(m.name, m.version, true);
console.log("Verified", count, "agent entries");
