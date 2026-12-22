# Git navigation release checks

Use [the directory](../ROUTING.md) for discovery. Everything linked there ships in Git. Local commands below are for maintainers.

## Ownership and updates

- Edit the README, categories, recipes and compatibility guides by hand. Review [routing choices](../tooling/navigation/routes.mjs) and [integration guidance](../tooling/navigation/guidance.mjs) alongside changes to the registry. Keep the optional CLI's [phrase rules](../registry/routing.json) independently tested.
- With Node 24 and the workspace dependencies installed, run `npm run registry` after original manifest changes. Run `npm run navigation` to render the routing matrix, provider and component guides, icon ranges, distribution and source inventory. Commit the output. Keep local notes outside generated folders.
- Run a provider check with `node tooling/cli.mjs sync PROVIDER --check`. A real sync requires a current generated tree. It computes the changed pages, records prior content in the transaction journal and writes the lock last. A failed publication restores the preceding pages and attribution. Use one writer. On interruption, `node tooling/cli.mjs doctor` triggers recovery. Check the result with `npm run navigation:check`.
- An updated snapshot stays pending until a reviewer approves its hash. Inspect upstream changes, dependency and license terms, transitive notices and relative imports. Update the preview manifest and lock as needed. Record an approved revision in [the review list](../tooling/previews/approved.json) only after review. Regenerate, test and inspect the Git diff. Pending revisions have metadata without copyable source or recommended icon imports.
- Keep provider attribution in [SOURCES.md](../SOURCES.md). The independent Liquid Glass upstream reference remains separate. Retain copied notices including the nested visx notice. Install dependencies only during authorized integration.
- The manual provider workflow validates a candidate in its own checkout before preparing an update PR. Failure leaves the default branch unchanged. To return to a cached earlier revision locally, use `node tooling/cli.mjs rollback PROVIDER` and recheck the result.

## Verification

Run `npm run check`, `npm run build`, `npm test`, `node tooling/isolated.mjs` and `node tooling/frameworks.mjs npm pnpm yarn bun next astro`. See [fixture prerequisites](v2.md#verification-and-release). The build validates the separate static API. Run `node scripts/test-componentforge-routing.mjs CHECKOUT` from the matching DevForge checkout to verify the shared handoff and read-only bridge.

The historical pre-cleanup v2.2 baseline contained 3 originals, 18 non-icon integrations and 3,711 icons across 19 providers. Tests compare the distribution with CLI output, follow relative imports, check all IDs, notices, links and anchors, and simulate failed publication and recovery. The [journeys](../tooling/navigation/journeys.mjs) follow preselected links or documented exact-path templates in a checkout and a simulated GitHub file map. They measure navigation, not independent AI intent accuracy.

## Historical measured context (pre-cleanup)

The following measurements predate the removal of project-derived components; rerun the measurement script for current counts.

Reproduce with `python tooling/navigation/measure.py --devforge PATH` using local tiktoken and its o200k_base data. Omit the flag for ComponentForge alone. Counts use LF text. Each unique page counts once before implementation retrieval. Scoped reads consume the README introduction (94 tokens) and complete subsequent files. Full-file reads include the entire 835-token README. ROUTING.md measures 1,156 tokens. No separate policy document is mandatory for standalone discovery.

| Journey | Cases | Max reads | Scoped median / max tokens | Full median / max tokens | Separate notice max |
| --- | ---: | ---: | ---: | ---: | ---: |
| Exact ID | 21 | 2 | 466 / 632 | 1,207 / 1,373 | 2,257 |
| Known provider | 18 | 3 | 860 / 1,072 | 1,601 / 1,813 | 2,257 |
| General category | 21 | 4 | 1,759 / 1,944 | 2,500 / 2,685 | 2,257 |
| Icon | 7 | 3 | 2,366 / 3,213 | 3,107 / 3,954 | 738 |
| Recipe | 10 | 5 | 2,097 / 2,370 | 2,838 / 3,111 | 2,257 |
| Reuse, compatibility or gap | 13 | 3 | 1,470 / 1,503 | 2,211 / 2,244 | 0 |

Notices count the selected distribution or original license files, plus icon license references, separately from discovery. These are upper bounds for the 90 measured journeys only. Implementation bytes, host files and third-party package contents are outside the measurement.

For the matching DevForge integration, full-file overhead is 1,335 tokens for its README, 5,498 for the AutoForge skill including mandatory policies, 2,968 for its directory and 441 for the single shared handoff. These are separate from ComponentForge costs. Apply all relevant safeguards even when they exceed a budget. Specialist instructions depend on the task.
