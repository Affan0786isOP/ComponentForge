# Feedback and notifications

- [Sonner toaster](../components/sonner/toaster.md) renders short-lived React notifications. Mount it once in a shared layout.
- [Animated state icons](../components/animated-icons.md) provide local loading, success and error feedback with CSS and an optional React adapter.

Use visible text with state changes. A transient toast can disappear before an error is understood. Keep actionable errors inline near the relevant control, and avoid announcing the same status twice.

For vanilla or minimal hosts, update persistent text inside a live region. Test repeated feedback, interruption, reduced motion and screen-reader announcements.
