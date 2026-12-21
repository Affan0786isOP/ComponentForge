# Astro

Inspect the target page, its existing islands and the integrations in the Astro config. Check for the React integration and compatible packages before choosing a React adapter.

**Without React** use [vanilla originals](vanilla.md), native elements and the host script lifecycle. A CSS indicator, glass header or theme controller can work without an island. Do not add React for discovery or assume a React component can be hydrated by a different renderer.

**With React** use [compatible entries](react.md) inside an existing island where possible. Server-render static output when no events are needed. Hydrate an interactive island with the host's appropriate client directive. Avoid deferring a critical control until after the user needs it. Keep shared state and context within compatible boundaries.

Check initial HTML, no-script behavior, hydration, page transitions, repeated navigation and listener cleanup. Reuse the existing theme initialization and verify [bundle cost](performance.md). For an unsupported integration, state the missing runtime and offer a native alternative before proposing any added framework.
