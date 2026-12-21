# ComponentForge

A copy-and-own web component registry for developers and [DevForge](https://github.com/Affan0786isOP/DevForge). Use Node 24 and npm from the checkout.

```sh
npm ci
npm run dev
```

Open [the gallery](http://127.0.0.1:4173/) to test live previews, filter by adapter and download guides.

## Install from a reviewed checkout

```sh
node tooling/cli.mjs list
node tooling/cli.mjs search navbar
node tooling/cli.mjs add glass-navbar --framework react --dir ../my-app
node tooling/cli.mjs check glass-navbar --framework react --dir ../my-app
node tooling/cli.mjs diff glass-navbar --framework react --dir ../my-app
```

Use a trusted host root. Omit the framework for vanilla. The CLI copies source and notices, never installs dependencies or wires host entry points. Read the copied guide. Check lists every file and diff lists only changed or missing files. Exit codes are 0 for success, 1 for differences and 2 for errors. Add refuses modified files. For upgrades, install into an empty staging directory and merge reviewed changes in your host. No npm publication is required.

## Catalog

- [Theme Switcher](components/theme-switcher/) includes early initialization, radial reveal and adaptive favicon. Its React adapter stays at components/ui/theme-switcher.tsx for compatibility. See [extraction notes](docs/theme-switcher.md).
- [Glass Navbar](components/glass-navbar/) includes V3 material, optional refraction and a React header wrapper. Host geometry and navigation remain separate.
- [Animated Icons](components/animated-icons/) provides original CSS loading, success and error indicators and an optional React adapter.

All three start experimental. Original [Saad](sources/saad-portfolio/), [V3](sources/affan-portfolio-v3/) and [Liquid Glass](sources/liquid-glass/) references retain their provenance. They are excluded from CLI installs.

## Architecture

Each component owns a [schema-validated manifest](registry/schemas/component.json). The generator builds a deterministic [index](registry/registry.json) for selective agent discovery, the gallery and the CLI. Physical paths are explicit so existing integrations can migrate independently. [Shared conventions](foundations/) keep tokens and accessibility consistent. The validation workspace is private and separate from copied runtime files.

Run `npm run check` for metadata, TypeScript and CLI tests. Build all demo entries with `npm run build`. Install browser engines with `npx playwright install --with-deps chromium firefox webkit`, then run `npm test`. See [contribution and extraction workflow](CONTRIBUTING.md).

## v2 provider preview

Discover 19 providers and install individual React integrations from a reviewed checkout.

```sh
npm run cf -- providers
npm run cf -- search "animated chart"
npm run cf -- add shadcn/button --dir ../app --dry-run
npm run cf -- doctor
```

See the [CLI, architecture and migration guide](docs/v2.md), [source inventory](SOURCES.md) and [draft release notes](CHANGELOG.md). Global publication and deployment remain pending.
