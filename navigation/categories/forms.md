# Form state and validation

Use [React Hook Form](../components/rhf/use-form.md) to coordinate registration, validation and submission in a React form. Native forms often suffice for a short submission.

Choose a [styled submit button](../components/shadcn/button.md) or [press-aware button](../components/react-aria/button.md) only if the host lacks one. Reuse existing field markup and resolver logic. A submit handler and a separate press handler can submit twice.

Supply labels, persistent field errors, focus on the first invalid field and server validation. There is no complete field kit, schema resolver or authentication backend here. For non-React hosts start with native inputs, constraints and form submission.
