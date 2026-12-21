# Interactive 3D hero

## Minimum

Keep the heading, primary action and a static fallback in host HTML. If a real scene is required and React, Three.js and WebGL 2 are compatible, begin with the [React Three Fiber cube](../components/r3f/cube.md).

## Optional additions

A [CSS indicator](../components/animated-icons.md) can accompany visible loading text. Use a [React Aria button](../components/react-aria/button.md) or native button for explicit activation. Use existing scene controls if available.

## Integration and gaps

Share one renderer and camera setup. Lazy-load the canvas after the critical content, constrain pixel density and reserve its size. The example renders a static mesh. The host supplies any interaction, models, control mapping, animation and fallback art. For unsupported React versions or a strict budget keep the static presentation.

## Verify

Test WebGL denial, context loss, resize, repeated mounting and GPU cleanup. Keep keyboard-accessible alternatives outside the canvas. Respect reduced motion, pause work when hidden and measure the initial route separately from the scene chunk.
