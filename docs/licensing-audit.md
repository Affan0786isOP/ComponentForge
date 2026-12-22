# MIT licensing readiness audit — 2026-12-22

**Status: preliminary; do not merge until owner rights and distribution gates are cleared.** Baseline `ed2d4c9a47f679eaec03e8f06e0cad061c7753c6` (507 tracked blobs, complete recursive GitHub tree). The root previously had no LICENSE. Proposed MIT terms apply only to project-owned original work; they do not supersede external grants.

## Provider inventory

All 19 provider notice files under [licenses/](../licenses/) were retrieved and reviewed for license family. Generated [SOURCES.md](../SOURCES.md) records 17 MIT providers, Lucide ISC and MIT, and React Aria Apache-2.0. Preserve both Lucide notices and the Apache license, any NOTICE and modified-file notices where required. Retain [visx pattern notice](../distribution/bklit/line-chart/patterns/LICENSE-visx-pattern) with Bklit distribution. All pins and provider source archives must still be independently compared against applicable original license files; local notice presence is not proof of complete rights.

## Original components and snapshots

| Component / path | Evidence and requirement |
|---|---|
| animated-icons | Manifest calls it original CSS. Owner confirmation required; MIT notice must travel with the selectively copied guide/code. |
| glass-navbar | Manifest references Affan-Portfolio-V3 58445987 and liquid-glass-js. Existing LICENSE.txt includes MIT notices for LiquidGlassSkill (Aref Azizian) and liquid-glass-js (Armagan Amcalar). Retain both; verify portfolio extraction rights and carry separate owner notice. |
| theme-switcher | Extracted from Saad-Portfolio v2.4.11 and PULSE-2.1 0b4160f. Confirm extraction and copyright-holder permission (including client-owned material if any). No component license currently listed in installable files. |
| sources/ | Reference-only snapshots of Saad, Affan V3 and LiquidGlassSkill. Never assume all snapshots are owned or MIT. Preserve original terms; keep excluded from CLI installs. |
| distribution/, registry/, navigation/, licenses/ | Generated/provider-derived materials retain applicable upstream terms and notices. Local wrapper code may be MIT only to extent owner controls rights. |

## Dependency inventory (lockfile declarations, not license-text verification)

| License | Validation workspace | Preview workspace |
|---|---:|---:|
| MIT | 79 | 142 |
| Apache-2.0 | 5 | 10 |
| ISC | 2 | 12 |
| BSD-3-Clause | 2 | 2 |
| MPL-2.0 | 14 | 0 |
| BlueOak-1.0.0 | 1 | 0 |
| 0BSD | 0 | 1 |
| MIT AND ISC AND BSD-3-Clause | 0 | 1 |
| Total non-root package entries | 103 | 168 |

MPL entries are axe and lightningcss (including platform variants) in development tooling, BlueOak is tar. Dependencies are not relicensed by changing project license metadata. Check actual distribution/bundle contents, including preview output, for notices, source availability and other obligations; a lockfile is not a complete redistribution manifest.

## Before merge

- Confirm copyright-holder name and rights, including permissions for previous contributions and extracted client/other project code. Explicitly exclude unknown rights from MIT.
- Verify upstream pinned texts and NOTICE files, copied headers, and redistributed preview/bundle licenses independently. Preserve existing generated notices; do not hand-edit generated source records.
- Include the owner MIT notice in the three original-component install receipts/files, with manifests and regenerated indexes where needed; verify each CLI adapter in a clean host. Keep third-party component notices intact. No runtime/registry edits yet.
- Confirm root LICENSE and scoped README/CONTRIBUTING language, then set MIT metadata in the private owner-controlled validation workspaces and their lockfile root entries. Do not change provider metadata, upstream snapshots, or private/public status.
- Run `npm run registry`, `npm run check`, `npm run build`, `npm test` and `npm run cf -- doctor`; record real evidence. Local clone failed TLS verification, so these checks were NOT run in this audit.
- Merge only with explicit approval. No deployment, publishing or automatic merging.

References: [MIT](https://opensource.org/license/mit), [Apache-2.0 section 4](https://apache.org/licenses/LICENSE-2.0.html), [upstream source inventory](../SOURCES.md).
