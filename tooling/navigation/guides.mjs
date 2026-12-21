import registry from "../../registry/registry.json" with { type: "json" };
import approved from "../previews/approved.json" with { type: "json" };
import { providers, load, lock } from "../store.mjs";
import { materialize } from "../resolve.mjs";
import { names } from "./routes.mjs";
import { guidance, usage, originals } from "./guidance.mjs";
import { iconPages, iconDirectory } from "./icons.mjs";

const code = (text) => "`" + text + "`";
const link = (label, url) => `[${label}](${url})`;
const bullets = (items) => items.map((x) => "- " + x).join("\n");

function requirements(p, d, required) {
  const packages = Object.entries(required).map(([name, pin]) =>
    code(name + "@" + pin),
  );
  const peers = Object.entries(d.peers).map(
    ([name, range]) =>
      code(name + " " + range) +
      (d.optional?.[name]?.optional ? " (optional upstream)" : ""),
  );
  return bullets([
    "React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.",
    "**Pinned packages** " + packages.join(", "),
    ...(peers.length ? ["**Peer ranges** " + peers.join(", ")] : []),
    ...(p.registry ? ["Configure Tailwind and host theme tokens."] : []),
  ]);
}

function providerGuide(p, d, pin, reviewed) {
  const g = guidance[p.id];
  const available =
    p.method === "icons"
      ? `[Find one of ${d.items.length} named exports by initial](../icons/README.md#${p.id}).`
      : bullets(
          d.items.map((item) => {
            const id = p.id + "/" + item;
            return (
              link(id, "../components/" + id + ".md") + " — " + usage[id][0]
            );
          }),
        );
  const alternatives = g.alternatives.map((id) => link(names[id], id + ".md"));
  return `# ${names[p.id]}

${g.purpose}

## Use when

${g.use}

## Avoid when

${g.avoid}

## Available components

${available}
${reviewed ? "" : "\n**Pending review.** Keep the previous approved revision or use the host implementation.\n"}
## Requirements

${requirements(p, d, { ...d.dependencies, ...p.requires })}

Check the selected guide for item-specific additions.

## Integration

${g.setup}

## Alternatives

${alternatives.length ? alternatives.join(" · ") + ". Confirm the specific capability before switching." : "Prefer a compatible host or native solution. For a gap, scope a local implementation."}

## Verification

${g.verify}

## Provenance

[${p.repo}](https://github.com/${p.repo}) · [Upstream docs](${p.docs}) · [${p.id === "lucide" ? "ISC and MIT" : d.spdx}](../../licenses/${p.id}.txt)

${p.registry ? "Source digest" : "Version"} ${code(pin.version)}${d.commit ? " · commit " + code(d.commit) : ""}

Snapshot ${code(pin.key)} · synced ${pin.date}
`;
}

function implementation(id, item, files) {
  const root = "../../../distribution/" + id + "/";
  const main = item + ".tsx";
  if (!files[main] || !files["LICENSE.txt"])
    throw Error("Incomplete source for " + id);
  const paths = Object.keys(files);
  const important = paths.filter(
    (name) =>
      name !== main &&
      (paths.length <= 6 || name === "utils.ts" || name.includes("LICENSE")),
  );
  return [
    "Copy the " +
      link("complete directory", root) +
      " with its relative paths and notices.",
    bullets([
      link("Entry · " + main, root + main),
      ...important.map((file) => link(file, root + file)),
    ]),
    ...(paths.length > 6
      ? [
          link(
            "All " + paths.length + " source and notice files",
            root + "FILES.md",
          ) + " · include nested folders.",
        ]
      : []),
  ].join("\n\n");
}

function componentGuide(p, item, d, pin, required, files) {
  const id = p.id + "/" + item;
  const g = guidance[p.id];
  const [title, example] = usage[id];
  const source = files
    ? implementation(id, item, files)
    : "**Pending review.** Do not copy this revision. Use a compatible host implementation or an earlier approved pin.";
  return `# ${names[p.id]} · ${title}

${code(id)} · ${code(pin.version)} · [provider and alternatives](../../providers/${p.id}.md)

${g.purpose} ${g.use}

## Requirements

${requirements(p, d, required)}

## Implementation

${source}

Preserve the [license](../../../licenses/${p.id}.txt), local edits and snapshot ${code(pin.key)}.

## Integration

${g.setup} ${g.avoid}

${files ? "Example inside the host component, using host data and handlers\n\n```tsx\n" + example + "\n```\n" : ""}
## Verification

Build in the host. ${g.verify}
`;
}

function originalGuide(m) {
  const [purpose, setup, verify] = originals[m.name];
  const files = (paths) =>
    bullets(paths.map((path) => link(path.split("/").pop(), "../../" + path)));
  return `# ${purpose}

${code(m.name)} · ${m.version} · ${m.status}

## Requirements

Vanilla core${m.dependencies.length ? " with " + m.dependencies.join(", ") : " with no package dependencies"}. Use the optional adapter only in a React host.

## Implementation

${files(m.files)}

## React adapter

${files(m.adapters.react)}

## Integration

${setup}

## Verification

${verify}

## Provenance

${m.source}. Preserve notices and any local edits. See the [manifest](../../components/${m.name}/component.json).
`;
}

export function* guides({
  approvals = approved,
  pins = lock,
  snapshot = load,
} = {}) {
  const index = [];
  for (const m of registry) {
    if (["reference", "deprecated"].includes(m.status)) continue;
    yield ["navigation/components/" + m.name + ".md", originalGuide(m)];
  }
  for (const p of providers) {
    const pin = pins[p.id];
    const d = snapshot(p);
    const reviewed = pin.key === approvals[p.id];
    if (pin.version !== d.version) throw Error("Pin mismatch " + p.id);
    if (
      reviewed &&
      !["MIT", "Apache-2.0"].includes(d.spdx) &&
      !(
        p.id === "lucide" &&
        d.spdx === "NOASSERTION" &&
        /ISC License/.test(d.license) &&
        /MIT License/.test(d.license)
      )
    )
      throw Error("Review redistribution terms for " + p.id);
    yield [
      "navigation/providers/" + p.id + ".md",
      providerGuide(p, d, pin, reviewed),
    ];
    if (p.method === "icons") {
      yield* iconPages(p, d, reviewed, index);
      continue;
    }
    for (const item of d.items) {
      if (!/^[a-z0-9-]+$/.test(item)) throw Error("Invalid item");
      const required = { ...d.dependencies, ...p.requires };
      const files = materialize(p, item, d, required);
      if (reviewed) {
        const dir = `distribution/${p.id}/${item}/`;
        for (const [name, text] of Object.entries(files)) {
          if (
            !/^(?:[\w-]+\/)*(?:[\w-]+\.tsx?|LICENSE-[\w-]+|LICENSE\.txt)$/.test(
              name,
            )
          )
            throw Error("Unexpected source " + name);
          yield [dir + name, text];
        }
        const paths = Object.keys(files);
        if (paths.length > 6) {
          yield [
            dir + "FILES.md",
            `# ${p.id}/${item} source files\n\nKeep these paths together, including all notices.\n\n${bullets(paths.sort().map((file) => link(file, file)))}\n`,
          ];
        }
      }
      yield [
        `navigation/components/${p.id}/${item}.md`,
        componentGuide(p, item, d, pin, required, reviewed ? files : null),
      ];
    }
  }
  yield ["navigation/icons/README.md", iconDirectory(index)];
}
