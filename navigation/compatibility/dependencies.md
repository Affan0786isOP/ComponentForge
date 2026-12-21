# Dependencies and host reuse

Check only the feature's imports, nearest package manifest, workspace version constraints and relevant lockfile entries. Inspect path aliases, framework or style configuration only when a selected import needs them. Unknown versions remain unverified.

1. Honor explicit constraints, including zero new dependencies. Reuse compatible host code first.
2. Compare direct pins and required peers from the selected guide against declared and resolved versions. Check optional peers if installed. Keep React and React DOM aligned and respect narrower ranges. A matching name alone is insufficient.
3. Combine requirements once across selected entries. If Motion or Framer Motion already exists, check compatible imports before adding a runtime. Prefer a suitable installed chart library. Reuse a single toast renderer, dialog owner and theme controller.
4. Explain unresolved conflicts and missing capabilities. Use an existing equivalent or a small adaptation when a new dependency would violate constraints.

Discovery never installs packages. Before authorized changes preview the diff or the [optional dry run](../../docs/agent-integration.md#optional-local-cli). Preserve local edits, reviewed revisions, third-party notices and the host package manager. Commit manifest and lockfile changes together. Verify types, the production build and [bundle impact](performance.md).
