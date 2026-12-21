import fs from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const directories = [
  "navigation/components",
  "navigation/providers",
  "navigation/icons",
  "distribution",
];

// Recovery reads the journal from disk. Never follow links or accept a path
// outside the generated trees, even when the journal has been edited.
function target(path) {
  if (
    path !== "ROUTING.md" &&
    !directories.includes(path) &&
    (!directories.some((prefix) => path.startsWith(prefix + "/")) ||
      !/^(?:[\w-]+\/)+[\w-]+(?:\.[\w-]+)?$/.test(path))
  )
    throw Error("Invalid generated path " + path);
  let file = root;
  for (const part of path.split("/")) {
    file = resolve(file, part);
    if (fs.lstatSync(file, { throwIfNoEntry: false })?.isSymbolicLink())
      throw Error("Refusing generated symlink " + path);
  }
  return file;
}

function* existing(dir) {
  const base = target(dir);
  if (!fs.existsSync(base)) return;
  for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
    const path = dir + "/" + entry.name;
    if (entry.isDirectory()) yield* existing(path);
    else if (entry.isFile()) yield path;
    else throw Error("Unexpected entry " + path);
  }
}

export function changes(output) {
  const files = new Set(output.keys());
  for (const dir of directories)
    for (const path of existing(dir)) files.add(path);
  const before = {},
    after = {};
  for (const path of files) {
    const file = target(path);
    if (directories.includes(path)) throw Error("Expected file " + path);
    const prior = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
    const next = output.get(path) ?? null;
    // Git may leave CRLF guides in place when switching across the commit
    // introducing LF attributes. Source and notices still need byte parity.
    if (
      prior === next ||
      (path.endsWith(".md") && prior?.replaceAll("\r\n", "\n") === next)
    )
      continue;
    before[path] = prior;
    after[path] = next;
  }
  return { before, after };
}

export function publish(files, write) {
  for (const [path, content] of Object.entries(files)) {
    const file = target(path);
    if (content === null) {
      if (fs.existsSync(file)) fs.unlinkSync(file);
    } else if (
      !fs.existsSync(file) ||
      fs.readFileSync(file, "utf8") !== content
    ) {
      write(path, content);
    }
  }
}
