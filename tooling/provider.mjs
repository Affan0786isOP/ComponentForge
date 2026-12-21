import { candidate } from "./fetch.mjs";
import { resolveItem } from "./resolve.mjs";
import { lock, load, sync, read } from "./store.mjs";
export function adapter(p) {
  const discover = () => load(p);
  return {
    discover,
    search(query = "") {
      const words = query.toLowerCase().trim().split(/\s+/);
      return discover()
        .items.filter((item) =>
          words.every((word) =>
            [p.id, item, p.category, ...(p.tags || [])]
              .join(" ")
              .toLowerCase()
              .includes(word),
          ),
        )
        .map((item) => ({
          id: p.id + "/" + item,
          category: p.category,
          version: lock[p.id].version,
        }));
    },
    resolve(item, dir, apply = false, patches = {}, merge = false) {
      return resolveItem(p, item, dir, apply, patches, merge);
    },
    checkUpdates() {
      return sync([p], false);
    },
    sync(version) {
      return sync([p], true, false, async (p) => {
        const d = await candidate(p);
        if (d.version !== version)
          throw Error("Requested revision no longer current");
        return d;
      });
    },
    validate() {
      const d = discover();
      if (
        lock[p.id].version !== d.version ||
        read("licenses/" + p.id + ".txt") !== d.license.replaceAll("\r\n", "\n")
      )
        throw Error("Provenance mismatch " + p.id);
      return true;
    },
  };
}
