import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { providers } from "./store.mjs";
export function prepareUpdate(report, run) {
  if (!report.length) return "unchanged";
  const [change] = report;
  const provider = providers.find((p) => p.id === change.id);
  if (report.length !== 1 || !provider || !change.to)
    throw Error("Expected one provider update");
  const branch = "upstream/" + provider.id;
  const title =
    "chore(upstream): update " + provider.id + " to " + change.to.slice(0, 12);
  const body = [
    "Review the [upstream releases](" + change.release + ").",
    "",
    "Pinned revision `" + change.from + "` → `" + change.to + "`.",
    "",
    "Breaking changes require " +
      (change.breaking
        ? "explicit review."
        : "review of the release notes even for same-major updates."),
    "",
    "License unchanged (" +
      change.license +
      "). Registry, Git navigation, build and React fixture passed. Review the new pin before publishing source or previews.",
    "",
    "## Dependency and source changes",
    "",
    "```json",
    JSON.stringify(
      { dependencies: change.dependencies, files: change.files },
      null,
      2,
    ),
    "```",
  ].join("\n");
  const open = JSON.parse(
    run("gh", [
      "pr",
      "list",
      "--head",
      branch,
      "--state",
      "open",
      "--json",
      "number",
    ]),
  );
  if (open.length > 1) throw Error("Duplicate active update PRs");
  run("git", ["switch", "-c", branch]);
  run("git", [
    "add",
    "registry",
    "licenses",
    "SOURCES.md",
    "ROUTING.md",
    "navigation",
    "distribution",
  ]);
  run("git", ["commit", "-m", title]);
  const ref = "refs/heads/" + branch;
  const remote = run("git", ["ls-remote", "--heads", "origin", ref])
    .trim()
    .split(/\s/)[0];
  run("git", [
    "push",
    "--force-with-lease=" + ref + ":" + remote,
    "origin",
    branch,
  ]);
  run("gh", [
    "pr",
    ...(open.length
      ? ["edit", String(open[0].number)]
      : ["create", "--head", branch]),
    "--title",
    title,
    "--body",
    body,
  ]);
  return open.length ? "updated" : "created";
}
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  const report = JSON.parse(fs.readFileSync(process.argv[2]));
  console.log(
    prepareUpdate(report, (cmd, args) =>
      execFileSync(cmd, args, { encoding: "utf8" }),
    ),
  );
}
