import { fileURLToPath } from "node:url";
import { adapter } from "./provider.mjs";
import { providers, lock, load, sources, sync, read } from "./store.mjs";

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
  if (cmd === "sources") {
    const doc = sources();
    if (opts.write)
      fs.writeFileSync(
        fileURLToPath(new URL("../SOURCES.md", import.meta.url)),
        doc,
      );
    return doc;
  }
  if (cmd === "doctor") {
    if (sources() !== read("SOURCES.md")) throw Error("Stale sources");
    for (const x of providers) adapter(x).validate();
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
        adapter(x).search(cmd === "list" ? "" : term),
      ),
    );
  }
  if (rest.length || (term && !p)) throw Error("Unknown provider");
  if (["sync", "outdated", "rollback"].includes(cmd)) {
    if (item || (cmd === "rollback" && !p)) throw Error("Specify provider");
    const changes = await sync(
      p ? [p] : providers,
      cmd !== "outdated" && !opts.check,
      cmd === "rollback",
    );
    if (cmd === "outdated" && !p) {
      const file = fileURLToPath(
        new URL("../public/upstream-status.json", import.meta.url),
      );
      fs.mkdirSync(fileURLToPath(new URL("../public/", import.meta.url)), {
        recursive: true,
      });
      const tmp = file + "." + crypto.randomUUID();
      fs.writeFileSync(
        tmp,
        JSON.stringify({
          checked: new Date().toISOString(),
          versions: Object.fromEntries(
            providers.map((x) => [x.id, lock[x.id].version]),
          ),
          changes,
        }),
      );
      fs.renameSync(tmp, file);
    }
    return changes;
  }
  if (!p || !item || !["info", "diff", "check", "add"].includes(cmd))
    throw Error("Unknown command or item");
  if (opts.framework && opts.framework !== "react")
    throw Error("React required");
  const config = resolve(opts.dir, "componentforge.json");
  const plan = adapter(p).resolve(
    item,
    opts.dir,
    cmd === "add" && !opts["dry-run"],
    fs.existsSync(config) ? JSON.parse(fs.readFileSync(config)) : {},
    opts.merge,
  );
  if (
    ["diff", "check"].includes(cmd) &&
    plan.changes.some((c) => c.status !== "same")
  )
    process.exitCode = 1;
  return { ...plan, docs: p.docs, repository: p.repo };
}
