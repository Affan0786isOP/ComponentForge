import diff3 from "diff3";
import fs from "node:fs";
import { dirname } from "node:path";
export function reconcile(original, local, next) {
  if (original === undefined || local === next) return null;
  if (local === original) return next;
  if (original === next) return local;
  const result = diff3(
    local.split("\n"),
    original.split("\n"),
    next.split("\n"),
  );
  if (result.some((h) => h.conflict)) return null;
  return result.flatMap((h) => h.ok).join("\n");
}
export function writeHost(changes) {
  const staged = [],
    created = [];
  try {
    for (const { target, before, content } of changes) {
      fs.mkdirSync(dirname(target), { recursive: true });
      if (before === undefined) {
        fs.writeFileSync(target, content, { flag: "wx" });
        created.push(target);
      } else {
        const tmp = target + "." + crypto.randomUUID();
        fs.writeFileSync(tmp, content, { flag: "wx" });
        staged.push({ target, before, tmp, content });
      }
    }
    for (const file of staged) {
      if (fs.readFileSync(file.target, "utf8") !== file.before)
        throw Error("Concurrent modification " + file.target);
      fs.renameSync(file.tmp, file.target);
      file.done = true;
    }
  } catch (error) {
    for (const f of staged) {
      if (f.done && fs.readFileSync(f.target, "utf8") === f.content)
        fs.writeFileSync(f.target, f.before);
      if (fs.existsSync(f.tmp)) fs.unlinkSync(f.tmp);
    }
    for (const target of created)
      if (
        fs.readFileSync(target, "utf8") ===
        changes.find((c) => c.target === target).content
      )
        fs.unlinkSync(target);
    throw error;
  }
}
