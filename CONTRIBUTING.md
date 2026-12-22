# Contributing a component

Use a feature branch and one scoped PR. Search the registry first. When a consumer supplies a reusable fix, reproduce the problem as a test, remove host data and routing assumptions, and send the smallest portable change upstream. Never mirror a private application automatically.

1. Run `npm run new -- component-name`. This fails if the directory already exists. Record origin, revision, redistribution permission and any required notices. Keep reference snapshots under `sources/` out of installations. The scaffold deliberately fails validation until source is supplied.
2. Keep portable behavior in the component folder, with optional core, styles and adapters subdirectories. List all installable files as repo-relative paths including the guide and required licenses. Keep React imports in adapters. Declare runtime dependencies and document host initialization and cleanup. Keep optional public assets in the files list and map public names to source paths in assets.
3. Add a demo under demos/name and a Playwright spec under tests. For a gallery preview, register the interactive example in apps/gallery/main.tsx. Search, filters and guides come from the registry. Verify themes, 320px layout, keyboard, motion preferences and lifecycle. Run the CLI against a clean directory for every adapter.
4. Increment the component version and update CHANGELOG.md. Patch fixes, minor additions and major breaking changes independently. Keep previous import paths through a documented migration window.
5. Run `npm run registry`, commit the generated index, then run `npm run check`, `npm run build` and `npm test`. Include evidence in the PR and manifest before promotion. Review host changes before updating a consumer.

## Maturity

| Stage | Required review evidence |
| --- | --- |
| reference | Origin recorded, unavailable for installation |
| experimental | Portable implementation and integration guide |
| alpha | Functional tests and install verification |
| beta | Cross-browser and accessibility review |
| stable | Named consuming app, pinned revision and compatibility results |
| deprecated | Replacement and migration instructions, installation disabled |

Validation checks evidence presence for alpha through stable. Reviewers verify its scope and accuracy.

## Upstream providers

Start with [the v2 contributor guide](docs/v2.md). Keep original source notices intact. Include a small fixture, verified package and license metadata and evidence from the isolated installation suite. Review generated diffs before submitting.

## Licensing

By submitting original contributions intended for inclusion, contributors offer them under the project's [MIT License](LICENSE) unless separately agreed in writing. Contribute only material you have rights to license. Record exact upstream revisions, license, copyright notices and redistribution permission for imports. Preserve upstream terms and attach all applicable notices to the installable files list and generated outputs. Do not add material with unclear permission. See [license scope](LICENSING.md) and [audit gates](docs/licensing-audit.md).
