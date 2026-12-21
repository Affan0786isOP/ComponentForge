import { pathToFileURL } from "node:url";
import { read, sources, write } from "../store.mjs";
import { routing } from "./routes.mjs";
import { guides } from "./guides.mjs";
import { changes, publish } from "./files.mjs";

export function render(options) {
  const output = new Map([["ROUTING.md", routing()]]);
  for (const [path, content] of guides(options)) {
    if (output.has(path)) throw Error("Duplicate generated file " + path);
    output.set(path, content);
  }
  return output;
}

export function check(output = render()) {
  const stale = Object.keys(changes(output).after);
  if (sources() !== read("SOURCES.md")) stale.push("SOURCES.md");
  if (stale.length)
    throw Error(
      "Stale navigation. Run npm run navigation. " +
        stale.slice(0, 5).join(", "),
    );
}

if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  const output = render();
  if (process.argv.includes("--write")) {
    publish(changes(output).after, write);
    write("SOURCES.md", sources());
  }
  check(output);
  console.log(
    "Verified",
    output.size,
    "generated navigation and distribution files",
  );
}
