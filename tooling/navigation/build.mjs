import fs from "node:fs";
import { read } from "../store.mjs";
import { routing } from "./routes.mjs";

const output = routing();
if (process.argv.includes("--write")) fs.writeFileSync("ROUTING.md", output);
else if (read("ROUTING.md") !== output) throw Error("Stale ROUTING.md");
