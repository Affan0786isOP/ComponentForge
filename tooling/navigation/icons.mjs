import { names } from "./routes.mjs";

export const pageSize = 48;

const options = {
  lucide:
    "Set size, color and strokeWidth. For export Name, aliases include LucideName and NameIcon.",
  phosphor:
    "Set size, color and weight (thin, light, regular, bold, fill or duotone). The shorter alias without Icon is deprecated.",
};

export function* iconPages(p, d, reviewed, index) {
  const title = names[p.id];
  const letterGroups = Object.groupBy(d.items.toSorted(), (name) => name[0]);
  index.push(
    `## ${title}\n\n[${p.pkg}@${d.version}](../providers/${p.id}.md) · ${d.items.length} icons\n`,
  );
  for (const [letter, group] of Object.entries(letterGroups)) {
    if (!/^[a-z]$/.test(letter)) throw Error("Invalid icon initial");
    const links = [];
    for (let i = 0; i < group.length; i += pageSize) {
      const page = group.slice(i, i + pageSize);
      const filename = letter + (i ? "-" + (1 + i / pageSize) : "") + ".md";
      const path = p.id + "/" + filename;
      const range = page[0] + " … " + page.at(-1);
      links.push(`[${group.length > pageSize ? range : letter}](${path})`);
      const rows = page.map((name) => {
        const symbol = d.symbols[name];
        if (!/^[a-z0-9-]+$/.test(name) || !symbol || !/^[A-Z]\w*$/.test(symbol))
          throw Error("Invalid icon " + name);
        const value = reviewed
          ? `import { ${symbol} } from "${p.pkg}";`
          : symbol;
        return `| ${p.id}/${name} | \`${value}\` |`;
      });
      yield [
        "navigation/icons/" + path,
        `# ${title} · ${range}

[${p.pkg}@${d.version}](../../providers/${p.id}.md) · React 18+ · [Retain license](../../../licenses/${p.id}.txt) · [Other ranges](../README.md#${p.id})

${reviewed ? options[p.id] + " Name icon-only controls and hide decorative SVGs." : "**Pending review.** Do not import from this revision."}

| Canonical ID | ${reviewed ? "Named export and import" : "Export under review"} |
| --- | --- |
${rows.join("\n")}
`,
      ];
    }
    index.push("- " + links.join(" · "));
  }
  index.push("");
}

export function iconDirectory(index) {
  return `# Icon lookup

Reuse the installed family. Choose [Lucide](#lucide) for strokes or [Phosphor](#phosphor) for weights. Use the lowercase kebab-case name after the slash. Open only the initial or inclusive range containing that name. Ranges follow ASCII order, including hyphens.

Copy the exact import in the matching row. If absent, use a host icon, visible text or a confirmed equivalent. Never guess a symbol or load the whole catalog.

${index.join("\n")}`;
}
