import { providers, lock, load, sources, sync, read } from "./store.mjs";
import { resolveItem } from "./resolve.mjs";
import fs from "node:fs";
import { resolve } from "node:path";
export async function command(cmd, term, opts, entries) {
  const [namespace, item, ...rest] = term.split("/");
  const p = providers.find((x) => x.id === namespace);
  if (term && ["sources", "doctor", "providers"].includes(cmd))
    throw Error("Unexpected argument");
  const compact = providers.map((x) => ({
    id: x.id,
    category: x.category,
    method: x.method,
    version: lock[x.id].version,
  }));
  if (cmd === "providers") return compact;
  if (cmd === "sources") return sources();
  if (cmd === "doctor") {
    if (sources() !== read("SOURCES.md")) throw Error("Stale sources");
    for (const x of providers)
      if (
        read("licenses/" + x.id + ".txt") !==
        load(x).license.replaceAll("\r\n", "\n")
      )
        throw Error("License mismatch " + x.id);
    return { verified: providers.length };
  }
  if (cmd === "search" || cmd === "list") {
    if (cmd === "list" && term && !p) throw Error("Unknown provider");
    const local =
      cmd === "list" && term
        ? []
        : entries
            .filter((m) =>
              [m.name, m.category, ...m.tags, ...Object.keys(m.adapters)]
                .join(" ")
                .toLowerCase()
                .includes(term.toLowerCase()),
            )
            .map((m) => ({ id: m.name, version: m.version, status: m.status }));
    return local.concat(
      (cmd === "list" && term ? [p] : providers).flatMap((x) =>
        load(x)
          .items.filter(
            (i) =>
              cmd === "list" ||
              term
                .toLowerCase()
                .split(/\s+/)
                .every((t) =>
                  [x.id, i, x.category, x.id === "bklit" ? "animated" : ""]
                    .join(" ")
                    .includes(t),
                ),
          )
          .map((i) => ({
            id: x.id + "/" + i,
            category: x.category,
            version: lock[x.id].version,
          })),
      ),
    );
  }
  if (rest.length || (term && !p)) throw Error("Unknown provider");
  if (["sync", "outdated", "rollback"].includes(cmd)) {
    if (item || (cmd === "rollback" && !p)) throw Error("Specify provider");
    return sync(
      p ? [p] : providers,
      cmd !== "outdated" && !opts.check,
      cmd === "rollback",
    );
  }
  if (!p || !item || !["info", "diff", "check", "add"].includes(cmd))
    throw Error("Unknown command or item");
  if (opts.framework && opts.framework !== "react")
    throw Error("React required");
  const config = resolve(opts.dir, "componentforge.json");
  const plan = resolveItem(
    p,
    item,
    opts.dir,
    cmd === "add" && !opts["dry-run"],
    fs.existsSync(config) ? JSON.parse(fs.readFileSync(config)) : {},
  );
  if (
    ["diff", "check"].includes(cmd) &&
    plan.changes.some((c) => c.status !== "same")
  )
    process.exitCode = 1;
  return { ...plan, docs: p.docs, repository: p.repo };
}
