# React Three Fiber

A React Three Fiber canvas with a box mesh.

## Use when

Use as a minimal starting scene in a compatible React 19 host.

## Avoid when

Avoid for static imagery, React 18, server-only rendering or devices without a viable graphics fallback.

## Available components

- [r3f/cube](../components/r3f/cube.md) — Cube

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@react-three/fiber@9.8.2`, `three@0.188.0`, `@types/three@0.187.0`
- **Peer ranges** `expo >=43.0` (optional upstream), `react >=19 <19.4`, `three >=0.156`, `expo-gl >=11.0` (optional upstream), `react-dom >=19 <19.4` (optional upstream), `expo-asset >=8.4` (optional upstream), `react-native >=0.78` (optional upstream), `expo-file-system >=11.0` (optional upstream)

Check the selected guide for item-specific additions.

## Integration

Lazy-load in a sized client container after checking WebGL 2. Supply a static alternative. The cube has no controls, animation or model loader.

## Alternatives

Prefer a compatible host or native solution. For a gap, scope a local implementation.

## Verification

Check first-load bytes, resize, context loss, navigation cleanup, low-power devices and the fallback without WebGL.

## Provenance

[pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) · [Upstream docs](https://r3f.docs.pmnd.rs) · [MIT](../../licenses/r3f.txt)

Version `9.8.2` · commit `e6ec3506ebf7879c26bd5ac27986b5d4421f3254`

Snapshot `804b0a9c6076b88d9345e37b29dffdf2c65a51e6405de069994daf8286480bab` · synced 2026-12-21
