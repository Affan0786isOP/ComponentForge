# Vanilla and other hosts

Start with the existing DOM, CSS tokens and module entry point. The experimental original has no required React runtime.

- [Animated state icons](../components/animated-icons.md) pair CSS with visible status text.

Read the chosen file list. Compile TypeScript in the host, serve required assets under the correct base URL and preserve notices. Keep script initialization idempotent. Tear down observers and event handlers when the page or element unmounts.

Provider adapters here require React, including icon imports and hooks from libraries that also publish other builds. For Vue, Svelte or another unsupported runtime, describe the gap before adapting. Prefer native HTML, host components or a separately reviewed framework implementation.

Verify keyboard operation, first paint, navigation, missing JavaScript, [reduced motion](accessibility.md) and the production build.
