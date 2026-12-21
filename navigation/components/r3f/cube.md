# React Three Fiber · Cube

`r3f/cube` · `9.8.2` · [provider and alternatives](../../providers/r3f.md)

A React Three Fiber canvas with a box mesh. Use as a minimal starting scene in a compatible React 19 host.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@react-three/fiber@9.8.2`, `three@0.188.0`, `@types/three@0.187.0`
- **Peer ranges** `expo >=43.0` (optional upstream), `react >=19 <19.4`, `three >=0.156`, `expo-gl >=11.0` (optional upstream), `react-dom >=19 <19.4` (optional upstream), `expo-asset >=8.4` (optional upstream), `react-native >=0.78` (optional upstream), `expo-file-system >=11.0` (optional upstream)

## Implementation

Copy the [complete directory](../../../distribution/r3f/cube/) with its relative paths and notices.

- [Entry · cube.tsx](../../../distribution/r3f/cube/cube.tsx)
- [LICENSE.txt](../../../distribution/r3f/cube/LICENSE.txt)

Preserve the [license](../../../licenses/r3f.txt), local edits and snapshot `804b0a9c6076b88d9345e37b29dffdf2c65a51e6405de069994daf8286480bab`.

## Integration

Lazy-load in a sized client container after checking WebGL 2. Supply a static alternative. The cube has no controls, animation or model loader. Avoid for static imagery, React 18, server-only rendering or devices without a viable graphics fallback.

Example inside the host component, using host data and handlers

```tsx
<Cube />
```

## Verification

Build in the host. Check first-load bytes, resize, context loss, navigation cleanup, low-power devices and the fallback without WebGL.
