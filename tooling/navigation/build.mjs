import fs from "node:fs";
import { dirname } from "node:path";
import { read } from "../store.mjs";
import { routing } from "./routes.mjs";
import { guides } from "./guides.mjs";

const output = new Map([["ROUTING.md", routing()], ...guides()]);
for (const [path, content] of output) {
  if (process.argv.includes("--write")) {
    fs.mkdirSync(dirname(path), { recursive: true });
    fs.writeFileSync(path, content);
  } else if (read(path) !== content) throw Error("Stale " + path);
}
