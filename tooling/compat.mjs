import { providers } from "./store.mjs";
import { resolveItem } from "./resolve.mjs";
import fs from "node:fs";
import { spawnSync } from "cross-spawn";
const dir = process.argv[2] || fs.mkdtempSync(".compat-");
if (!process.argv[2]) {
  const dependencies = Object.assign(
    {
      react: "19.3.1",
      "react-dom": "19.3.1",
      "@types/react": "19.3.4",
      "@types/react-dom": "19.3.0",
    },
    ...providers.flatMap((p) =>
      p.items.map((i) => resolveItem(p, i, dir).required),
    ),
  );
  fs.writeFileSync(
    dir + "/package.json",
    JSON.stringify({ private: true, dependencies }),
  );
  if (
    spawnSync("npm", ["install", "--ignore-scripts"], {
      cwd: dir,
      stdio: "inherit",
    }).status !== 0
  )
    throw Error("Fixture installation failed");
}
for (const p of providers)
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
process.exitCode =
  spawnSync(process.execPath, ["node_modules/typescript/bin/tsc", "-p", dir], {
    stdio: "inherit",
  }).status ?? 1;
