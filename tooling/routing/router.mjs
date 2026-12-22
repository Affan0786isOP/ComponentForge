import fs from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import rules from "../../registry/routing.json" with { type: "json" };
import originals from "../../registry/registry.json" with { type: "json" };
import { providers, load, lock } from "../store.mjs";
import { resolveItem, materialize } from "../resolve.mjs";
const root = fileURLToPath(new URL("../../", import.meta.url));
const active = (m) => !["reference", "deprecated"].includes(m.status);
const local = (id) => originals.find((m) => m.name === id && active(m));
const cache = new Map();
function snapshot(p) {
  if (!cache.has(p.id)) cache.set(p.id, load(p));
  return cache.get(p.id);
}
const host = (dir) => {
  if (!dir) return {};
  const file = resolve(dir, "package.json");
  const m = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, "utf8"))
    : {};
  return { ...m.devDependencies, ...m.dependencies };
};
export function get(id, o = {}) {
  const m = local(id);
  if (m) {
    const framework = o.framework === "react" ? "react" : "vanilla";
    const paths = [...m.files, ...(m.adapters[framework] || [])];
    const data = {
      id,
      version: m.version,
      status: m.status,
      frameworks: ["vanilla", ...Object.keys(m.adapters)],
      dependencies: m.dependencies,
      files: paths,
      guide: paths.find((f) => f.endsWith("README.md")),
    };
    if (o.source)
      return Object.fromEntries(
        paths.map((path) => [
          path,
          fs.readFileSync(resolve(root, path), "utf8"),
        ]),
      );
    if (o.instructions)
      return fs.readFileSync(resolve(root, data.guide), "utf8");
    return o.dependencies ? data.dependencies : data;
  }
  const [ns, item, ...extra] = id.split("/");
  const p = providers.find((p) => p.id === ns);
  if (!p || extra.length || !snapshot(p).items.includes(item))
    throw Error("Unknown or unavailable ID");
  const d = snapshot(p),
    required = { ...d.dependencies, ...p.requires };
  const files = materialize(p, item, d, required);
  if (o.source) return files;
  if (o.dependencies) return { required, peers: d.peers };
  const instructions =
    "Use a React client boundary. " +
    (p.registry ? "Configure Tailwind and theme tokens. " : "") +
    "Preview with node tooling/cli.mjs add " +
    id +
    " --dir HOST --dry-run --json. Retain the license.";
  return o.instructions
    ? instructions
    : {
        id,
        version: d.version,
        revision: lock[ns].key,
        frameworks: ["react"],
        docs: p.docs,
        license: d.spdx,
        required,
        peers: d.peers,
        files: Object.keys(files),
        instructions,
      };
}
const clean = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const has = (q, a) => (" " + q + " ").includes(" " + a + " ");
function near(a, b) {
  if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    a.slice(i + 1) === b.slice(i) ||
    a.slice(i) === b.slice(i + 1) ||
    (a[i] === b[i + 1] &&
      a[i + 1] === b[i] &&
      a.slice(i + 2) === b.slice(i + 2))
  );
}
function classify(raw) {
  if (local(raw) || /^[a-z0-9-]+\/[a-z0-9-]+$/.test(raw))
    return { ids: [raw], why: "exact ID" };
  const [q, ...negative] = clean(raw).split(
    /\b(?:without|excluding|except|avoid|no)\b/,
  );
  const deny = negative.join(" ");
  const explicit = providers.find((p) => has(q, clean(p.id)));
  const blocked = (id) => has(deny, clean(id.split("/")[0]));
  // These capabilities have no reviewed implementation in the current catalog.
  if (!explicit && /\b(?:dark mode|light dark|theme|color scheme) (?:switcher|switch|toggle|button)\b|\b(?:glass|frosted) (?:header|nav|navbar|navigation)\b/.test(q))
    return { ids: [], why: "no reviewed component for this intent" };
  if (!explicit && /\b(?:loading|success|error|state) icon\b/.test(q))
    return { ids: ["animated-icons"], why: "status feedback" };
  if (
    /\b(?:icons?|glyphs?|pictogram|symbol|iconography)\b/.test(q) ||
    explicit?.method === "icons"
  ) {
    const name = q
      .replace(
        /\b(?:the|me|a|an|for|my|app|of|with|give|show|want|find|need|please|get|use|add|i|lucide|phosphor|icons?|glyphs?|pictogram|symbol|iconography|svg|vector|outline|multi|weights?)\b/g,
        " ",
      )
      .trim()
      .replace(/\s+/g, "-")
      .replace(/^(right|left|up|down)-arrow$/, "arrow-$1");
    const order = /weight|phosphor/.test(q)
      ? ["phosphor", "lucide"]
      : ["lucide", "phosphor"];
    if (!name) return { ids: [], why: "specify an icon name" };
    return {
      ids: order
        .filter((n) => !blocked(n) && (!explicit || explicit.id === n))
        .map((n) => n + "/" + name),
      why: "icon name",
    };
  }
  if (
    /\b(bar|pie|scatter|area|donut|radar|candlestick) (chart|graph)s?\b/.test(q)
  )
    return { ids: [], why: "only line charts are pinned" };
  const scored = [];
  for (const rule of rules) {
    for (const a of rule.aliases) {
      const match = has(q, a) || has(q, a + "s") || has(q, a.replace(/s$/, ""));
      const fuzzy =
        !match && !a.includes(" ") && q.split(" ").some((w) => near(w, a));
      if (match || fuzzy)
        scored.push({
          rule,
          score: match ? 100 + a.length : 1,
          why: fuzzy ? "spelling: " + a : a,
        });
    }
  }
  scored.sort((a, b) => b.score - a.score);
  const hit = scored[0];
  if (
    !hit &&
    explicit &&
    explicit.items.length === 1 &&
    q.trim() === clean(explicit.id)
  )
    return { ids: [explicit.id + "/" + explicit.items[0]], why: "provider" };
  if (!hit) return { ids: [], why: "no matching intent" };
  let ids = hit.rule.ids.filter((id) => !blocked(id));
  if (explicit) ids = ids.filter((id) => id.startsWith(explicit.id + "/"));
  return { ids, why: hit.why, category: hit.rule.category };
}
export function route(raw, o = {}) {
  const limit = o.best ? 1 : Number(o.limit ?? 3);
  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 5 ||
    !raw.trim() ||
    raw.length > 1000
  )
    throw Error("Expected a short request and limit 1–5");
  const { ids, why, category } = classify(raw.trim());
  const deps = host(o.dir);
  const framework =
    o.framework ||
    (/\b(vanilla|plain javascript)\b/i.test(raw)
      ? "vanilla"
      : deps.astro
        ? "astro"
        : deps.react
          ? "react"
          : o.dir
            ? "vanilla"
            : "unknown");
  const rejected = [],
    matches = [];
  if (/\b(vue|svelte|angular|react native)\b/i.test(raw))
    return { status: "no_match", matches: [], reason: "Unverified framework" };
  for (const id of ids) {
    const m = local(id);
    try {
      if (m) {
        if (
          !["vanilla", "react", "astro", "next", "unknown"].includes(framework)
        )
          throw Error("Unverified framework");
        const reused =
          o.dir && m.files.every((f) => fs.existsSync(resolve(o.dir, f)));
        matches.push({
          id,
          status: m.status,
          compatibility: reused ? "existing files, check diff" : "portable",
          framework:
            framework === "react" || framework === "next" ? "react" : "vanilla",
        });
        continue;
      }
      const meta = get(id);
      if (!["react", "next", "astro", "unknown"].includes(framework))
        throw Error("React required");
      if (framework === "astro" && !deps["@astrojs/react"])
        throw Error("Verify Astro React integration");
      const noNew =
        o["no-new-deps"] ||
        /\b(?:without|no) new (?:deps|dependencies)\b/i.test(raw);
      if (noNew && !o.dir) throw Error("Provide --dir to verify dependencies");
      let installed = false,
        reuse = false;
      if (o.dir) {
        const [ns, item] = id.split("/");
        const p = providers.find((p) => p.id === ns);
        const config = resolve(o.dir, "componentforge.json");
        const overrides = fs.existsSync(config)
          ? JSON.parse(fs.readFileSync(config, "utf8"))
          : {};
        const plan = resolveItem(p, item, o.dir, false, overrides);
        if (plan.conflicts.length) throw Error(plan.conflicts.join(", "));
        if (noNew && plan.install.length)
          throw Error("Requires new dependencies");
        installed = !plan.install.length;
        reuse = plan.changes.every((c) => c.status === "same");
      }
      matches.push({
        id,
        compatibility: reuse
          ? "already installed"
          : installed
            ? "dependencies present"
            : o.dir
              ? "host checked"
              : "unverified",
        framework: "react",
        ...(o.compact ? {} : { version: meta.version }),
      });
    } catch (e) {
      rejected.push({ id, reason: e.message });
    }
  }
  const rank = (m) =>
    ({ "already installed": 3, "dependencies present": 2 })[m.compatibility] ||
    0;
  if (!/animated|moving|accessible|unstyled|headless|weights?/i.test(raw))
    matches.sort((a, b) => rank(b) - rank(a));
  const first = matches[0];
  const warnings = [];
  if (
    first &&
    /\b(animated|motion)\b/i.test(raw) &&
    ["shadcn/button", "react-aria/button", "recharts/line-chart"].includes(
      first.id,
    )
  )
    warnings.push("Base component only. Verify or add motion separately.");
  if (first && /reduced.motion/i.test(raw))
    warnings.push("Check reduced-motion behavior in the host before use.");
  return {
    ...(warnings.length ? { warnings } : {}),
    status: first ? "match" : "no_match",
    category,
    matches: matches.slice(0, limit),
    ...(rejected.length ? { rejected } : {}),
    ...(o.explain || !first ? { reason: why } : {}),
    ...(first
      ? { next: "node tooling/cli.mjs get " + first.id + " --metadata --json" }
      : {}),
  };
}
export function plan(query, o = {}) {
  const parts = query
    .replace(/with (?:multiple )?weights/gi, "multi weight")
    .replace(/drag and drop/gi, "drag drop")
    .split(/\s*(?:[,;+]|\band\b|\bwith\b)\s*/i)
    .filter(Boolean);
  if (!parts.length || parts.length > 12) throw Error("Expected 1–12 requests");
  const required = {},
    conflicts = [],
    ids = new Set(),
    unmatched = [],
    warnings = [];
  for (const part of parts) {
    const r = route(part, { ...o, best: true });
    const id = r.matches[0]?.id;
    if (!id) {
      unmatched.push({ part, reason: r.rejected || r.reason });
      continue;
    }
    ids.add(id);
    warnings.push(...(r.warnings || []));
    for (const [dep, v] of Object.entries(get(id).required || {})) {
      if (required[dep] && required[dep] !== v)
        conflicts.push({ dep, versions: [required[dep], v] });
      else required[dep] = v;
    }
  }
  return {
    ids: [...ids],
    required,
    conflicts,
    unmatched,
    warnings: [...new Set(warnings)],
  };
}
