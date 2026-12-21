# React Resizable Panels

A resizable panel group for split workspaces.

## Use when

Use when users benefit from adjusting the proportions of adjacent panes.

## Avoid when

Avoid for a fixed grid or a narrow screen that needs a single pane.

## Available components

- [panels/group](../components/panels/group.md) — Panel group

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `react-resizable-panels@4.27.6`
- **Peer ranges** `react ^18.0.0 || ^19.0.0`, `react-dom ^18.0.0 || ^19.0.0`, `@types/react ^18.2.6 || ^19.0.0` (optional upstream)

Check the selected guide for item-specific additions.

## Integration

Place Panel children and Separator controls from react-resizable-panels inside Group. Define orientation, size constraints and a compact layout.

## Alternatives

Prefer a compatible host or native solution. For a gap, scope a local implementation.

## Verification

Resize by keyboard and pointer. Check minimum sizes, focus on separators, persistence and collapse at small widths.

## Provenance

[bvaughn/react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) · [Upstream docs](https://react-resizable-panels.vercel.app) · [MIT](../../licenses/panels.txt)

Version `4.27.6` · commit `ab79ae10ceceee405d6b5afd5ca9609574bd6214`

Snapshot `ffe7617958475d020b0c88a017266119c59a4f750aae796ce3e658348e5a18e4` · synced 2026-12-21
