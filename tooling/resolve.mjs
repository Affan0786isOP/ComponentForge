import ts from "typescript";
import { reconcile, writeHost } from "./merge.mjs";
import { lock } from "./store.mjs";
import { validate } from "./validate.mjs";
import fs from "node:fs";
import { resolve, dirname, posix } from "node:path";
import semver from "semver";
import { spawnSync } from "cross-spawn";
import { load } from "./store.mjs";
const cn =
  'import { clsx, type ClassValue } from "clsx"; import { twMerge } from "tailwind-merge"; export function cn(...args:ClassValue[]){return twMerge(clsx(args))}\n';
export function resolveItem(
  p,
  item,
  dir,
  apply = false,
  overrides = {},
  merge = false,
) {
  validate("overrides", overrides);
  const d = load(p);
  if (!d.items.includes(item) || !/^[-a-z0-9]+$/.test(item))
    throw Error("Unknown item");
  const id = p.id + "/" + item;
  const root = resolve(dir);
  const has = (file) => fs.existsSync(resolve(root, file));
  const manifest = has("package.json")
    ? JSON.parse(fs.readFileSync(resolve(root, "package.json")))
    : {};
  const deps = { ...manifest.devDependencies, ...manifest.dependencies };
  const installed = {};
  for (const name of new Set([
    ...Object.keys(p.requires),
    ...Object.keys(d.dependencies),
    ...Object.keys(d.peers),
    "react",
    "react-dom",
    "framer-motion",
    "motion",
  ])) {
    const path = "node_modules/" + name + "/package.json";
    if (has(path)) {
      const actual = JSON.parse(
        fs.readFileSync(resolve(root, path), "utf8"),
      ).version;
      if (semver.valid(actual)) installed[name] = actual;
    }
  }
  const configuration = [
    "tsconfig.json",
    "jsconfig.json",
    "vite.config.ts",
    "tailwind.config.js",
    "tailwind.config.ts",
    "components.json",
  ].filter(has);
  const aliases = {};
  for (const file of ["jsconfig.json", "tsconfig.json"])
    if (has(file)) {
      const config = ts.parseConfigFileTextToJson(
        file,
        fs.readFileSync(resolve(root, file), "utf8"),
      );
      Object.assign(aliases, config.config?.compilerOptions?.paths || {});
    }
  const manager =
    manifest.packageManager?.split("@")[0] ||
    Object.entries({
      "pnpm-lock.yaml": "pnpm",
      "yarn.lock": "yarn",
      "bun.lock": "bun",
      "bun.lockb": "bun",
    }).find(([file]) => has(file))?.[1] ||
    "npm";
  if (!["npm", "yarn", "pnpm", "bun"].includes(manager))
    throw Error("Unsupported manager");
  const required = { ...d.dependencies, ...p.requires };
  const files = materialize(p, item, d, required);
  const previous =
    merge && lock[p.id].previous
      ? materialize(p, item, load(p, lock[p.id].previous), {})
      : {};
  const writes = [];
  const receipt = ".componentforge.json";
  const signedBase =
    JSON.stringify({ id, revision: lock[p.id].previous }) + "\n";
  files[receipt] = JSON.stringify({ id, revision: lock[p.id].key }) + "\n";
  const stamp = resolve(root, "components/forge", id, receipt);
  const canMerge =
    merge &&
    lock[p.id].previous &&
    fs.existsSync(stamp) &&
    fs.readFileSync(stamp, "utf8") === signedBase;
  for (const { file, find, replace } of overrides[id] || []) {
    if (
      !find ||
      typeof replace !== "string" ||
      files[file]?.split(find).length !== 2 ||
      file === receipt ||
      file.includes("LICENSE")
    )
      throw Error("Override conflict " + file);
    files[file] = files[file].replace(find, () => replace);
  }
  const conflicts = [],
    install = [];
  if (
    deps.react &&
    (!semver.validRange(deps.react) || !semver.intersects(deps.react, ">=18"))
  )
    conflicts.push("React 18 or later required");
  for (const [name, version] of Object.entries(installed)) {
    if (!deps[name]) continue;
    if (
      !semver.satisfies(version, deps[name]) ||
      (d.peers[name] && !semver.satisfies(version, d.peers[name])) ||
      (required[name] && !semver.satisfies(version, "^" + required[name]))
    )
      conflicts.push("Installed version mismatch " + name + " " + version);
  }
  if (!deps.react) conflicts.push("React host required");
  for (const [name, range] of Object.entries(d.peers)) {
    if (!deps[name] && !required[name] && !d.optional[name]?.optional)
      conflicts.push("Missing peer " + name);
    if (
      deps[name] &&
      (!semver.validRange(deps[name]) || !semver.intersects(deps[name], range))
    )
      conflicts.push("Peer mismatch " + name);
  }
  for (const [name, version] of Object.entries(required)) {
    if (!deps[name]) install.push(name + "@" + version);
    else if (
      !semver.validRange(deps[name]) ||
      !semver.intersects(deps[name], "^" + version)
    )
      conflicts.push("Review " + name + " " + deps[name]);
  }
  if (required.motion && deps["framer-motion"] && !deps.motion)
    conflicts.push("Review existing framer-motion runtime");
  const changes = [];
  for (const [file, source] of Object.entries(files)) {
    if (!/^(?:[\w-]+\/)*[\w.-]+$/.test(file) || file.includes(".."))
      throw Error("Invalid path");
    const path = "components/forge/" + id + "/" + file;
    let cursor = root;
    for (const part of path.split("/")) {
      cursor = resolve(cursor, part);
      if (fs.lstatSync(cursor, { throwIfNoEntry: false })?.isSymbolicLink())
        throw Error("Refusing symlink");
    }
    let status = !has(path)
      ? "missing"
      : fs.readFileSync(cursor, "utf8") === source
        ? "same"
        : "modified";
    if (status === "missing") writes.push({ target: cursor, content: source });
    if (status === "modified" && canMerge && !file.includes("LICENSE")) {
      const before = fs.readFileSync(cursor, "utf8");
      const content =
        file === receipt ? source : reconcile(previous[file], before, source);
      if (content !== null) {
        status = content === before ? "preserved" : "merged";
        if (status === "merged")
          writes.push({ target: cursor, before, content });
      }
    }
    changes.push({ path, status, bytes: Buffer.byteLength(source) });
    if (status === "modified") conflicts.push(path);
  }
  const args = [
    manager === "npm" ? "install" : "add",
    ["npm", "pnpm"].includes(manager) ? "--save-exact" : "--exact",
    ...install,
  ];
  const result = validate("installation", {
    id,
    version: d.version,
    manager,
    framework: deps.next ? "Next.js" : deps.astro ? "Astro" : "React",
    build: deps.vite ? "Vite" : undefined,
    tailwind: deps.tailwindcss,
    aliases,
    configuration,
    installed,
    clientBoundary: true,
    setup: p.registry
      ? "Configure Tailwind and theme tokens. Use a client boundary."
      : "React client component",
    required,
    peers: d.peers,
    install,
    estimatedSourceBytes: changes.reduce((n, x) => n + x.bytes, 0),
    changes,
    conflicts,
  });
  if (apply) {
    if (conflicts.length) throw Error(conflicts.join(", "));
    if (install.length) {
      const r = spawnSync(manager, args, { cwd: root, encoding: "utf8" });
      if (r.status !== 0)
        throw Error(
          r.stderr ||
            r.stdout ||
            r.error?.message ||
            "Package installation failed",
        );
    }
    writeHost(writes);
  }
  return result;
}

export function materialize(p, item, d, required = {}) {
  let files = {};
  if (p.registry) {
    files["utils.ts"] = cn;
    for (const [name, text] of Object.entries(d.files)) {
      if (p.id === "shadcn" && item === "button" && name === "dialog.tsx")
        continue;
      const util = "./" + posix.relative(posix.dirname(name), "utils");
      files[name] = text
        .replaceAll('"cn"', '"./utils"')
        .replaceAll('"@/lib/utils"', '"' + util + '"')
        .replaceAll("@/registry/new-york-v4/ui/button", "./button")
        .replaceAll("../shimmering-text", "./src/shimmering-text");
    }
    if (item === "dialog") required["lucide-react"] = "1.94.0";
  } else {
    let symbol = p.symbol;
    if (p.method === "icons") symbol = d.symbols[item];
    let code =
      "export { " +
      symbol +
      ' } from "' +
      p.pkg +
      (p.id === "autoanimate" ? "/react" : "") +
      '"';
    if (p.id === "motion")
      code =
        'import { motion, useReducedMotion } from "motion/react"; export function FadeUp({children}:{children: React.ReactNode}) {const reduce=useReducedMotion(); return <motion.div initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}}>{children}</motion.div>}';
    if (p.id === "r3f")
      code =
        'import { Canvas } from "@react-three/fiber"; export function Cube(){return <Canvas><mesh rotation={[0.4,0.5,0]}><boxGeometry/><meshNormalMaterial/></mesh></Canvas>}';
    files[item + ".tsx"] = '"use client";\n' + code + "\n";
  }
  files["LICENSE.txt"] = d.license;

  return files;
}
