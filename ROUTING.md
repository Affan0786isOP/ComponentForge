# Quick routing reference

Use the table when you cannot run the CLI. The first compatible ID wins. Read only the matching row. Original IDs refer to components/ID/README.md. Provider IDs are React integrations. Use the exact ID on the website at /api/v1/components/ID.json or inspect its matching record in registry/providers.json. The lock key identifies its pinned registry/indexes/PROVIDER-KEY.json. For icons, prefer the website's single-letter index.

| Intent | Ordered candidates |
|---|---|
| button, btn | shadcn/button, react-aria/button |
| accessible button, aria button | react-aria/button, shadcn/button |
| dialog, modal | shadcn/dialog, radix/dialog |
| headless modal, unstyled dialog | radix/dialog, shadcn/dialog |
| tooltip, hover information | floating/use-floating |
| fade, fade up | motion/fade-up |
| auto animate, automatic layout animation | autoanimate/use-auto-animate |
| animated beam, connect nodes | magicui/animated-beam |
| animated chart, moving line graph | bklit/line-chart, recharts/line-chart |
| chart, graph | recharts/line-chart, bklit/line-chart |
| drag reorder, sortable list | dndkit/dnd-context |
| table, data grid | tanstack-table/use-react-table |
| huge list, infinite scrolling list | tanstack-virtual/use-virtualizer |
| split panes, resizable panels | panels/group |
| swipe gallery, image slider | embla/carousel |
| toast, notification bubble | sonner/toaster |
| form management, form validation | rhf/use-form |
| 3d cube, three dimensional cube | r3f/cube |
| loading wheel, spinner | animated-icons |
| glass header, glass nav | glass-navbar |
| dark mode switch, light dark toggle | theme-switcher |
| icon, glyph | lucide/{name}, phosphor/{name} |

An explicit provider takes priority. Verify availability before recommending a specific name. Icon names use lowercase kebab case. For special weights try Phosphor first. Chart providers currently offer line charts. A positioner is only one part of a tooltip. Avoid substituting another component when exact support is missing.

See [agent integration](docs/agent-integration.md) for compatibility, generation, testing and known limitations.
