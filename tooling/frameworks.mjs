import fs from "node:fs";
import { spawnSync } from "cross-spawn";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { providers } from "./store.mjs";
import { resolveItem } from "./resolve.mjs";
const provider = providers.find((p) => p.id === "lucide");
function run(cwd, command, args) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_TELEMETRY_DISABLED: "1",
      ASTRO_TELEMETRY_DISABLED: "1",
    },
  });
  if (result.status !== 0) throw result.error || Error(command + " failed");
}
for (const kind of process.argv.slice(2)) {
  const dir = fs.mkdtempSync(join(tmpdir(), "forge-" + kind + "-"));
  try {
    const manager = ["yarn", "bun", "pnpm"].includes(kind) ? kind : "npm";
    const deps = { react: "19.3.1", "react-dom": "19.3.1" };
    if (kind === "next")
      Object.assign(deps, {
        next: "16.5.3",
        typescript: "6.0.3",
        "@types/react": "19.3.4",
        "@types/node": "26.6.12",
      });
    if (kind === "astro")
      Object.assign(deps, { astro: "7.5.2", "@astrojs/react": "7.1.10" });
    function write(name, s) {
      fs.writeFileSync(join(dir, name), s);
    }
    write(
      "package.json",
      JSON.stringify({
        private: true,
        name: "fixture",
        type: "module",
        dependencies: deps,
      }),
    );
    if (manager === "yarn")
      write(".yarnrc", 'registry "https://registry.npmjs.org"\n');
    const file = { yarn: "yarn.lock", pnpm: "pnpm-lock.yaml", bun: "bun.lock" }[
      manager
    ];
    if (file) write(file, "");
    const plan = resolveItem(provider, "arrow-right", dir, true);
    if (
      plan.manager !== manager ||
      plan.install.length !== 1 ||
      resolveItem(provider, "arrow-right", dir).install.length
    )
      throw Error("Incorrect dependency plan");
    const source =
      'import {ArrowRight} from "../components/forge/lucide/arrow-right/arrow-right"';
    if (kind === "next") {
      fs.mkdirSync(join(dir, "app"));
      write(
        "app/layout.tsx",
        "export default function Layout({children}:{children:React.ReactNode}){return <html><body>{children}</body></html>}",
      );
      write(
        "app/page.tsx",
        source +
          ';export default function Page(){return <ArrowRight aria-label="Continue"/>}',
      );
      run(dir, process.execPath, [
        "node_modules/next/dist/bin/next",
        "build",
        "--webpack",
      ]);
    } else if (kind === "astro") {
      fs.mkdirSync(join(dir, "src/pages"), { recursive: true });
      write(
        "astro.config.mjs",
        'import react from "@astrojs/react";export default {integrations:[react()]}',
      );
      write(
        "src/pages/index.astro",
        "---\n" +
          source.replace("../components", "../../components") +
          '\n---\n<ArrowRight aria-label="Continue"/>',
      );
      run(dir, manager, ["exec", "--", "astro", "build"]);
    } else
      run(dir, process.execPath, [
        "--input-type=module",
        "-e",
        'import { ArrowRight } from "lucide-react"; if(!ArrowRight)throw Error()',
      ]);
    console.log("PASS", kind);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
  }
}
