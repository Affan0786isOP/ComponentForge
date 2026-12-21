import { hash } from "../fetch.mjs";
import { build } from "esbuild";
import { providers, load, lock } from "../store.mjs";
import { materialize, resolveItem } from "../resolve.mjs";
import approved from "./approved.json" with { type: "json" };
import fs from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "cross-spawn";
import { examples } from "./examples.mjs";
const dir = resolve("tooling/previews");
const out = resolve("public/previews");
if (!fs.existsSync(dir + "/node_modules/react")) {
  if (
    spawnSync("npm", ["ci", "--prefix", dir, "--ignore-scripts"], {
      stdio: "inherit",
    }).status !== 0
  )
    throw Error("Preview dependencies missing");
}
fs.mkdirSync(out, { recursive: true });
for (const p of providers) {
  if (approved[p.id] !== lock[p.id].key) continue;
  const d = load(p);
  for (const item of p.items) {
    const id = p.id + "/" + item;
    if (p.method === "preset")
      fs.writeFileSync(
        out + "/" + approved[p.id] + "-" + item + ".txt",
        materialize(p, item, d)[item + ".tsx"],
      );
    const dest = out + "/" + approved[p.id] + "-" + item + ".js";
    const stamp = hash(
      JSON.stringify([
        id,
        importsKey(),
        examples,
        p,
        fs.readFileSync(dir + "/package-lock.json", "utf8"),
      ]),
    );
    function importsKey() {
      return (
        fs.readFileSync(dir + "/build.mjs", "utf8") +
        fs.readFileSync("tooling/resolve.mjs", "utf8")
      );
    }
    const cache = dir + "/node_modules/.cache-" + p.id + "-" + item;
    if (
      fs.existsSync(cache) &&
      fs.existsSync(dest) &&
      fs.readFileSync(cache, "utf8") === stamp + hash(fs.readFileSync(dest))
    )
      continue;
    const plan = resolveItem(p, item, dir);
    if (plan.conflicts.length || plan.install.length)
      throw Error(
        "Review preview dependencies " + id + JSON.stringify(plan.conflicts),
      );
    const base = dir + "/components/forge/" + id;
    if (!fs.existsSync(base)) resolveItem(p, item, dir, true);
    if (plan.changes.some((x) => x.status === "modified"))
      throw Error("Modified preview fixture " + id);
    const [imports, body] =
      p.method === "icons"
        ? [
            'import * as Icons from "' + p.pkg + '"',
            'const Icon=Icons[window.icon];return <button aria-label="Resize icon" onClick={toggle}><Icon size={active?64:36}/></button>',
          ]
        : examples[id] || examples[p.id];
    const contents =
      'import React,{useRef,useState} from "react";import {createRoot} from "react-dom/client";' +
      imports +
      ";const reduce=window.reduce;const data=[8,13,9,18,23,17,28].map((value,i)=>({date:new Date(2025,0,i+1),value}));function App(){const [active,set]=useState(false);function toggle(){set(v=>!v)};" +
      body +
      '}createRoot(document.getElementById("app")).render(<App/>)';
    await build({
      stdin: { contents, resolveDir: base, loader: "tsx" },
      bundle: true,
      minify: true,
      jsx: "automatic",
      legalComments: "inline",
      define: { "process.env.NODE_ENV": '"production"' },
      outfile: dest,
    });
    fs.writeFileSync(cache, stamp + hash(fs.readFileSync(dest)));
  }
}
