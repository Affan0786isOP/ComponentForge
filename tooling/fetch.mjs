import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { entries } from "tar";
import semver from "semver";

export const hash = (x) => createHash("sha256").update(x).digest("hex");
async function get(url, raw = false) {
  for (let i = 0; i < 3; i++)
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(45000) });
      if (r.status === 429 || r.status === 403) {
        const seconds = Number(r.headers.get("retry-after") || 0);
        if (seconds > 30)
          throw Object.assign(Error("Rate limited until retry window " + url), {
            stop: true,
          });
        if (seconds)
          await new Promise((done) => setTimeout(done, 1000 * seconds));
      }
      if (!r.ok) throw Error(url + " " + r.status);
      return raw ? Buffer.from(await r.arrayBuffer()) : await r.json();
    } catch (e) {
      if (i === 2 || e.stop) throw e;
      await new Promise((done) => setTimeout(done, 1000 * 2 ** i));
    }
}
export async function candidate(p) {
  const lic =
    process.env.CF_USE_GH === "1"
      ? JSON.parse(
          execFileSync("gh", ["api", "repos/" + p.repo + "/license"], {
            encoding: "utf8",
          }),
        )
      : await get("https://api.github.com/repos/" + p.repo + "/license");
  const license = Buffer.from(lic.content, "base64").toString();
  const data = {
    license,
    spdx: lic.license.spdx_id,
    files: {},
    items: p.items,
    dependencies: {},
    peers: {},
  };
  if (p.registry) {
    const seen = new Set();
    async function visit(name) {
      if (seen.has(name)) return;
      seen.add(name);
      if (!/^(?:[\w-]+\/)*[a-z0-9-]+$/.test(name) || seen.size > 60)
        throw Error(name);
      const r = await get(p.registry + name + ".json");
      if (
        r.name !== name ||
        !Array.isArray(r.files) ||
        !r.files.length ||
        r.scripts ||
        r.postinstall ||
        r.command ||
        r.commands ||
        r.install ||
        r.installScript
      )
        throw Error("Invalid registry " + name);
      for (const { path, content } of r.files) {
        const file =
          p.id === "bklit"
            ? path.replace(/^src\/charts\//, "")
            : path.split("/").pop();
        if (
          !/^(?:[\w-]+\/)*(?:[\w-]+\.tsx?|LICENSE-[\w-]+)$/.test(file) ||
          typeof content !== "string" ||
          !content ||
          /\b(?:eval|Function)\s*\(|(?:node:)?child_process|document\.cookie|\bimport\s*\(\s*["']https?:/.test(
            content,
          ) ||
          (data.files[file] && data.files[file] !== content)
        )
          throw Error(path);
        data.files[file] = content;
      }
      for (const ref of r.registryDependencies || [])
        await visit(ref.replace("@" + p.id + "/", ""));
    }
    for (const name of p.items) await visit(name);
    data.version = hash(JSON.stringify(data.files));
  } else {
    const m = await get("https://registry.npmjs.org/" + p.pkg + "/latest");
    if (
      !semver.valid(m.version) ||
      semver.prerelease(m.version) ||
      m.deprecated ||
      m.name !== p.pkg
    )
      throw Error(p.pkg);
    if (new URL(m.dist.tarball).origin !== "https://registry.npmjs.org")
      throw Error("Unexpected archive origin");
    const bytes = await get(m.dist.tarball, true);
    if (
      "sha512-" + createHash("sha512").update(bytes).digest("base64") !==
      m.dist.integrity
    )
      throw Error("Bad integrity");
    data.version = m.version;
    data.commit = m.gitHead;
    data.sha256 = hash(bytes);
    data.dependencies[p.pkg] = m.version;
    data.peers = m.peerDependencies || {};
    data.optional = m.peerDependenciesMeta || {};
    if (p.method === "icons") {
      data.symbols = {};
      for await (const entry of entries(bytes)) {
        if (
          p.id === "lucide" &&
          entry.path === "package/dist/esm/icons/index.mjs"
        ) {
          for (const [, symbol, id] of (await entry.text()).matchAll(
            /default as (\w+) \} from '\.\/([\w-]+)\.mjs'/g,
          ))
            data.symbols[id] = symbol;
        }
        if (p.id === "phosphor" && entry.path === "package/dist/index.d.ts") {
          for (const [, name] of (await entry.text()).matchAll(
            /from '\.\/csr\/(\w+)'/g,
          )) {
            const id = name
              .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
              .toLowerCase();
            data.symbols[id] = name + "Icon";
          }
        }
      }
      data.items = Object.keys(data.symbols).sort();
    }
  }
  return data;
}
