// These are expected human-selected paths, not predictions by a classifier.
// The walker uses only linked Markdown, including when run without node_modules.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { posix } from "node:path";
import { pathToFileURL } from "node:url";

const intents = [
  ["Save changes in a styled button", "controls", "shadcn/button"],
  ["Support press interactions", "accessibility", "react-aria/button"],
  ["Open a styled modal", "overlays", "shadcn/dialog"],
  ["Headless modal with custom CSS", "overlays", "radix/dialog"],
  ["Anchor an existing tooltip", "overlays", "floating/use-floating"],
  ["Animate a section entrance", "animations", "motion/fade-up"],
  ["Animate child insertion", "animations", "autoanimate/use-auto-animate"],
  [
    "Draw a beam between two nodes",
    "creative-effects",
    "magicui/animated-beam",
  ],
  ["Animate a time series", "charts", "bklit/line-chart"],
  ["Plot an ordinary line graph", "charts", "recharts/line-chart"],
  ["Manage interactive columns", "tables", "tanstack-table/use-react-table"],
  ["Window a long feed", "layouts", "tanstack-virtual/use-virtualizer"],
  ["Swipe through images", "navigation", "embla/carousel"],
  ["Drop an item between regions", "interactions", "dndkit/dnd-context"],
  ["Toast a save confirmation", "feedback", "sonner/toaster"],
  ["Coordinate form errors", "forms", "rhf/use-form"],
  ["Resize adjacent panes", "layouts", "panels/group"],
  ["Show a simple mesh", "three-dimensional", "r3f/cube"],
  ["Show a loading indicator without React", "feedback", "animated-icons"],
  ["Add a frosted header", "navigation", "glass-navbar"],
  ["Switch themes before paint", "originals", "theme-switcher"],
];
const recipes = [
  ["analytics-dashboard", "bklit/line-chart", "tanstack-table/use-react-table"],
  ["admin-dashboard", "tanstack-table/use-react-table", "radix/dialog"],
  ["portfolio", "glass-navbar"],
  ["landing-page", "shadcn/button"],
  ["authentication-form", "rhf/use-form"],
  ["settings-page", "theme-switcher"],
  ["pricing-page", "react-aria/button"],
  ["data-table", "tanstack-table/use-react-table"],
  ["command-interface", "radix/dialog"],
  ["interactive-3d-hero", "r3f/cube"],
];
const decisions = [
  [
    "Existing control",
    "compatibility/dependencies",
    "Reuse compatible host code",
  ],
  ["Existing Motion", "compatibility/dependencies", "Framer Motion"],
  [
    "Existing graph library",
    "categories/charts",
    "Reuse an installed chart library",
  ],
  ["No new packages", "compatibility/dependencies", "zero new dependencies"],
  ["Astro without React", "compatibility/astro", "Without React"],
  ["Vue adaptation", "compatibility/vanilla", "unsupported runtime"],
  ["React 18 scene", "compatibility/react", "React 19"],
  ["Next hydration", "compatibility/nextjs", "serializable props"],
  ["Motion preferences", "compatibility/accessibility", "reduced motion"],
  ["Tight bundle", "compatibility/performance", "bundle"],
  ["Missing pie chart", "categories/charts", "No bar, pie"],
  ["Unknown component", null, "Never invent IDs"],
  ["Missing tooltip behavior", "categories/overlays", "dismissal"],
];
export function links(file, text) {
  return [
    ...text.replace(/```[\s\S]*?```/g, "").matchAll(/\[([^\]]*)\]\(([^)]+)\)/g),
  ]
    .filter(([, , url]) => !/^(?:[a-z]+:|\/\/)/i.test(url))
    .map(([, label, url]) => {
      const [path, anchor] = url.split("#");
      return {
        label,
        anchor,
        path: path
          ? posix.join(posix.dirname(file), decodeURIComponent(path))
          : file,
      };
    });
}

export function journeys(
  read = (file) => readFileSync(file, "utf8").replaceAll("\r\n", "\n"),
) {
  const results = [];
  function walk(kind, name, limit, visit) {
    const pages = new Map();
    const licenses = new Set();
    const sources = new Set();
    function open(file, from) {
      if (pages.has(file)) return pages.get(file);
      if (from) {
        const origin = pages.get(from);
        const shortcut =
          from === "README.md" &&
          ((kind === "exact" &&
            origin.includes("navigation/components/ID.md")) ||
            (kind === "provider" &&
              origin.includes("navigation/providers/PROVIDER.md")));
        assert(
          shortcut || links(from, origin).some((x) => x.path === file),
          name + ": " + from + " -> " + file,
        );
      }
      assert(/^(README\.md|ROUTING\.md|navigation\/.+\.md)$/.test(file));
      const text = read(file);
      pages.set(file, text);
      for (const { path } of links(file, text)) {
        if (
          /^(distribution|components)\//.test(path) &&
          /\.(tsx?|css|js)$/.test(path)
        )
          sources.add(path);
        if (
          /\/LICENSE[.-]/.test(path) ||
          (kind === "icon" && path.startsWith("licenses/"))
        )
          licenses.add(path);
      }
      return text;
    }
    open("README.md");
    if (!["exact", "provider", "icon"].includes(kind))
      open("ROUTING.md", "README.md");
    function select(id, from) {
      const file = "navigation/components/" + id + ".md";
      const guide = open(file, from);
      assert(guide.includes("`" + id + "`"));
      if (!guide.includes("Pending review")) {
        const base = id.includes("/") ? "distribution/" : "components/";
        assert(
          [...sources].some((path) => path.startsWith(base + id + "/")),
          id,
        );
      }
    }
    visit(open, select);
    assert(pages.size <= limit, name);
    results.push({
      kind,
      name,
      files: [...pages.keys()],
      licenses: [...licenses],
    });
  }
  for (const [name, category, id] of intents) {
    walk("category", name, 4, (open, select) => {
      const path = "navigation/categories/" + category + ".md";
      open(path, "ROUTING.md");
      select(id, path);
    });
    walk("exact", id, 2, (_, select) => select(id, "README.md"));
    if (id.includes("/"))
      walk("provider", id, 3, (open, select) => {
        const path = "navigation/providers/" + id.split("/")[0] + ".md";
        open(path, "README.md");
        select(id, path);
      });
  }
  for (const [name, ...ids] of recipes)
    walk("recipe", name, 5, (open, select) => {
      const index = "navigation/recipes/README.md";
      const file = "navigation/recipes/" + name + ".md";
      if (ids.length === 1) open(index, "ROUTING.md");
      open(file, ids.length === 1 ? index : "ROUTING.md");
      for (const id of ids) select(id, file);
    });
  for (const [name, path, clue] of decisions)
    walk("decision", name, 3, (open) => {
      const doc = path
        ? open("navigation/" + path + ".md", "ROUTING.md")
        : open("ROUTING.md");
      assert(doc.includes(clue), name);
    });
  for (const id of [
    "lucide/arrow-right",
    "lucide/house",
    "lucide/x",
    "lucide/zoom-out",
    "phosphor/arrow-right",
    "phosphor/heart",
    "phosphor/youtube-logo",
  ]) {
    walk("icon", id, 3, (open) => {
      const [family, name] = id.split("/");
      const index = "navigation/icons/README.md";
      const matches = links(index, open(index, "README.md")).filter(
        ({ label, path }) => {
          if (!path.startsWith("navigation/icons/" + family + "/"))
            return false;
          const [start, end] = label.split(" … ");
          return end ? name >= start && name <= end : start === name[0];
        },
      );
      assert.equal(matches.length, 1, id);
      const page = open(matches[0].path, index);
      assert(page.includes("| " + id + " | "), id);
    });
  }
  return results;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  console.log(JSON.stringify(journeys()));
