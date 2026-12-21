# Interactive 3D

Use the [React Three Fiber cube](../components/r3f/cube.md) as a minimal canvas and mesh when a React 19 host meets the exact peer range and WebGL 2 is available. Budget for Three.js and load the scene on demand.

The cube is static. Interaction, scene controls, models and animation are separate work. For a flat effect consider the [animated beam](../components/magicui/animated-beam.md) only when its dependencies fit.

Keep content and navigation outside the canvas. Provide a still image or CSS fallback, and test context failure, resize and cleanup. Avoid a second renderer when the host already has a suitable scene.
