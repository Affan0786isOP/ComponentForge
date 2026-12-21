# React

Start with the component already imported by the target feature. Check its public props, the host package manifest and only the relevant resolved versions. If it meets the requirement, keep it.

All provider integrations here target React web hosts with React 18 or later. A narrower peer range in the selected guide wins. In particular, the [3D example](../components/r3f/cube.md) uses a React 19 pin. An upstream package supporting other frameworks does not extend that support to this adapter.

- Use a single React and React DOM pair. Match installed types and the JSX transform.
- Inspect the selected entry and its supporting imports. Many package entries re-export one hook or primitive. Compose other parts from the existing package as needed.
- Call hooks at component scope. Attach measurement refs after mounting. Remove subscriptions on teardown and exercise Strict Mode remounts.
- Reuse the existing styling system. For registry source verify [Tailwind configuration](tailwind.md).

Check the production build, hydration, keyboard interaction, focus and [motion preferences](accessibility.md). For server components see [Next.js](nextjs.md). For incompatible peers, explain the mismatch and prefer a compatible host control or [vanilla original](vanilla.md).
