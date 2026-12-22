# MIT licensing readiness audit — 2026-12-22

**Status: scoped MIT implementation prepared on the draft branch; do not merge or publish until owner rights and distribution gates are cleared.** Baseline `ed2d4c9a47f679eaec03e8f06e0cad061c7753c6` (507 tracked blobs, complete recursive GitHub tree). The root previously had no LICENSE. Proposed MIT terms apply only to project-owned original work; they do not supersede external grants.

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
- Completed: owner MIT notice included in all three original-component manifests and deterministic registry/navigation outputs; all six targeted vanilla/React CLI install tests passed in a connector-reconstructed local fixture. Existing third-party component notices are unchanged.
- Completed on branch: standard MIT root text, scoped README/CONTRIBUTING, and MIT metadata in private validation-workspace package and lockfile root entries. Dependency entries, provider data and private/public status are unchanged.
- Run `npm run registry`, `npm run check`, `npm run build`, `npm test` and `npm run cf -- doctor`; record real evidence. Local clone failed TLS verification, so these checks were NOT run in this audit.
- Merge only with explicit approval. No deployment, publishing or automatic merging.

References: [MIT](https://opensource.org/license/mit), [Apache-2.0 section 4](https://apache.org/licenses/LICENSE-2.0.html), [upstream source inventory](../SOURCES.md).

## Remediation follow-up

The root MIT text and package root metadata are prepared for Affan-controlled original work only. [LICENSING.md](../LICENSING.md) explicitly excludes unclear rights and reference snapshots. The component notices are included in installable manifests and navigation guides; existing third-party files and pins were not changed. Owner approval to proceed was received; specific ownership/redistribution confirmation for extracted material and earlier contributions was requested and not yet recorded. No root LICENSE was retrieved from the three source projects at their recorded revisions.

Provider catalog SHA-256 integrity and stored license-text equality: **19/19 matched**. Upstream root license comparison (trimmed text): **17/19 matched**, five at recorded commits and twelve at default branches. Two pinned revisions did not return a root license; package-level checks remain pending. Default-branch matches do not prove historical package rights.

| Provider | License comparison | Revision evidence |
|---|---|---|
| shadcn | [Match](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md) | Current default branch |
| lucide | [Match](https://github.com/lucide-icons/lucide/blob/main/LICENSE) | Current default branch |
| motion | Not retrieved at recorded commit | Unresolved |
| magicui | [Match](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md) | Current default branch |
| bklit | [Match](https://github.com/bklit/bklit-ui/blob/main/LICENSE) | Current default branch |
| radix | [Match](https://github.com/radix-ui/primitives/blob/main/LICENSE) | Current default branch |
| floating | [Match](https://github.com/floating-ui/floating-ui/blob/master/LICENSE) | Current default branch |
| recharts | [Match](https://github.com/recharts/recharts/blob/main/LICENSE) | Current default branch |
| embla | [Match](https://github.com/davidjerleke/embla-carousel/blob/0fe65834136f1aa35e4c1a4a477e5ccb4bb5ee54/LICENSE) | Recorded commit |
| dndkit | [Match](https://github.com/clauderic/dnd-kit/blob/main/LICENSE) | Current default branch |
| sonner | [Match](https://github.com/emilkowalski/sonner/blob/ecce1841c55e4a72dfe139a8992b56498660125e/LICENSE.md) | Recorded commit |
| rhf | [Match](https://github.com/react-hook-form/react-hook-form/blob/master/LICENSE) | Current default branch |
| tanstack-table | [Match](https://github.com/TanStack/table/blob/main/LICENSE) | Current default branch |
| tanstack-virtual | [Match](https://github.com/TanStack/virtual/blob/main/LICENSE) | Current default branch |
| react-aria | [Match](https://github.com/adobe/react-spectrum/blob/dc1ebd8570b660daea0af0212b12fe1e3b348fa0/LICENSE) | Recorded commit |
| panels | [Match](https://github.com/bvaughn/react-resizable-panels/blob/ab79ae10ceceee405d6b5afd5ca9609574bd6214/LICENSE.md) | Recorded commit |
| r3f | Not retrieved at recorded commit | Unresolved |
| phosphor | [Match](https://github.com/phosphor-icons/react/blob/master/LICENSE) | Current default branch |
| autoanimate | [Match](https://github.com/formkit/auto-animate/blob/d736c88dc0a98f886627ec29eb7357b5576ae3c3/LICENSE) | Recorded commit |

All 18 checked distribution LICENSE.txt files match their respective provider notice byte-for-byte. Six targeted installation tests passed, using the actual original-component CLI with Node 24 and reconstructed source fixture (no npm install). Full npm/build/browser validation and actual generated bundle notice/source audit remain mandatory before merge or publication. Do not claim legal clearance from this metadata audit.
