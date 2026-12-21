import registry from "../../registry/registry.json" with { type: "json" };
import approved from "../previews/approved.json" with { type: "json" };
import { providers, load, lock } from "../store.mjs";
import { materialize } from "../resolve.mjs";
import { names } from "./routes.mjs";
import { guidance, usage, originals } from "./guidance.mjs";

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
      ? `${d.items.length} named exports. Look up the selected name in the [icon guide](../categories/icons.md).`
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

function componentGuide(p, item, d, pin, required, reviewed) {
  const id = p.id + "/" + item;
  const g = guidance[p.id];
  const [title, example] = usage[id];
  const source = reviewed
    ? `In a trusted checkout use ${code("node tooling/cli.mjs get " + id + " --source --json")}.`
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

${reviewed ? "Example inside the host component, using host data and handlers\n\n```tsx\n" + example + "\n```\n" : ""}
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

export function* guides() {
  for (const m of registry) {
    if (["reference", "deprecated"].includes(m.status)) continue;
    yield ["navigation/components/" + m.name + ".md", originalGuide(m)];
  }
  for (const p of providers) {
    const pin = lock[p.id];
    const d = load(p);
    const reviewed = pin.key === approved[p.id];
    if (pin.version !== d.version) throw Error("Pin mismatch " + p.id);
    yield [
      "navigation/providers/" + p.id + ".md",
      providerGuide(p, d, pin, reviewed),
    ];
    if (p.method === "icons") continue;
    for (const item of d.items) {
      if (!/^[a-z0-9-]+$/.test(item)) throw Error("Invalid item");
      const required = { ...d.dependencies, ...p.requires };
      materialize(p, item, d, required);
      yield [
        `navigation/components/${p.id}/${item}.md`,
        componentGuide(p, item, d, pin, required, reviewed),
      ];
    }
  }
}
