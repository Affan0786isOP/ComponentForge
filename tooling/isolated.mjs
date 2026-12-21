import { providers } from "./store.mjs";
import { resolveItem } from "./resolve.mjs";
import fs from "node:fs";
import { spawnSync } from "cross-spawn";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
for (const p of providers.filter(
  (_, i) => i % Number(process.argv[2] || 1) === Number(process.argv[3] || 0),
)) {
  const dir = mkdtempSync(join(tmpdir(), "cf-" + p.id + "-"));
  fs.writeFileSync(
    dir + "/package.json",
    JSON.stringify({
      private: true,
      dependencies: {
        react: "19.3.1",
        "react-dom": "19.3.1",
        "@types/react": "19.3.4",
        "@types/react-dom": "19.3.0",
      },
    }),
  );
  process.env.npm_config_ignore_scripts = "true";
  try {
    for (const item of p.items) resolveItem(p, item, dir, true);
    fs.writeFileSync(
      dir + "/tsconfig.json",
      JSON.stringify({
        compilerOptions: {
          target: "ES2022",
          module: "ESNext",
          moduleResolution: "Bundler",
          jsx: "react-jsx",
          strict: true,
          noEmit: true,
          skipLibCheck: true,
        },
        include: ["components"],
      }),
    );
    if (
      spawnSync(
        process.execPath,
        ["node_modules/typescript/bin/tsc", "-p", dir],
        { stdio: "inherit" },
      ).status !== 0
    )
      throw Error("Failed build");
    console.log("passed", p.id);
  } catch (e) {
    console.error(p.id, e.message);
    process.exitCode = 1;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
