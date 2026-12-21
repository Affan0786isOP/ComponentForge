// Editorial guidance belongs to the integration we ship, not the entire upstream library.
export const guidance = {
  shadcn: {
    purpose: "Styled button and modal source that the host can own.",
    use: "Use when Tailwind and semantic theme tokens already fit the design system.",
    avoid:
      "Avoid replacing a compatible button or mounting a second dialog primitive.",
    setup:
      "Scan the copied files in Tailwind and map foreground, background, primary, ring and border tokens. Keep the local class helper.",
    alternatives: ["react-aria", "radix"],
    verify:
      "Check variants, disabled and focus states, dark mode, and focus return after dismissal.",
  },
  lucide: {
    purpose: "Named outline icons for React.",
    use: "Use for consistent stroke icons at small sizes.",
    avoid:
      "Avoid namespace imports, guessed export names and a second icon runtime.",
    setup:
      "Import a single named export. Set size, color and strokeWidth to match adjacent icons.",
    alternatives: ["phosphor"],
    verify:
      "Inspect the bundle, baseline and stroke at actual size. Name the control and hide decorative SVGs from assistive technology.",
  },
  motion: {
    purpose: "A reduced-motion-aware entrance preset for React content.",
    use: "Use when a small upward fade communicates an arrival.",
    avoid:
      "Avoid duplicating Framer Motion or replaying entrances on every update.",
    setup:
      "Wrap the arriving content once. The preset reads the user's motion preference. Keep important content visible with scripting disabled.",
    alternatives: ["autoanimate"],
    verify:
      "Test reduced motion, initial render, remounting and keyboard focus during the transition.",
  },
  magicui: {
    purpose: "An animated SVG connection between two measured elements.",
    use: "Use when a decorative connection reinforces a relationship already present in text.",
    avoid:
      "Avoid adding Motion solely for a static connector or using a beam to convey the only reading order.",
    setup:
      "Position the container relatively and pass mounted container, start and end refs. Share the host Motion runtime.",
    alternatives: ["motion"],
    verify:
      "Resize and scroll, move both endpoints and test reduced motion. Keep the overlay clear of pointer targets.",
  },
  bklit: {
    purpose: "Animated time-series line charts with local chart utilities.",
    use: "Use for motion-led trends when the host can accommodate D3 and Motion.",
    avoid:
      "Avoid for static summaries, unrelated chart types or hosts with an adequate chart stack.",
    setup:
      "Keep the nested directories intact. Give the parent measurable dimensions. Map dates and numeric series to the chosen data key.",
    alternatives: ["recharts"],
    verify:
      "Check resizing, missing data, empty and loading states, keyboard access to equivalent values, reduced motion and bundle cost.",
  },
  radix: {
    purpose: "A headless dialog namespace for custom overlays.",
    use: "Use for modal semantics when the host owns presentation.",
    avoid:
      "Avoid nesting focus traps or treating this entry as a general control library.",
    setup:
      "Compose Root, Trigger, Portal, Overlay and Content. Supply Title, Description, Close and a visible focus style.",
    alternatives: ["shadcn"],
    verify:
      "Check initial focus, Tab containment, Escape, scroll locking and focus restoration.",
  },
  floating: {
    purpose: "Anchored positioning through the useFloating hook.",
    use: "Use for custom popovers that need to follow a reference element.",
    avoid:
      "Avoid for a complete dialog or when an existing overlay already manages positioning.",
    setup:
      "Bind refs.setReference and refs.setFloating, apply floatingStyles and configure updates while open. Supply dismissal, roles and focus behavior separately.",
    alternatives: ["radix"],
    verify:
      "Test viewport edges, scrolling ancestors, zoom, keyboard dismissal and cleanup on unmount.",
  },
  recharts: {
    purpose: "A LineChart export for conventional React graphs.",
    use: "Use for a labeled trend with ordinary series and axes.",
    avoid:
      "Avoid adding a parallel chart stack or assuming this export includes the series components.",
    setup:
      "Set explicit dimensions or a sized responsive parent. Import Line and any axes separately from recharts. Align react-is with the host React version.",
    alternatives: ["bklit"],
    verify:
      "Check axes at mobile widths, long labels, empty data, an equivalent text or table view and disabled animation under reduced motion.",
  },
  embla: {
    purpose: "The default React carousel hook.",
    use: "Use for a draggable viewport with controlled slide navigation.",
    avoid:
      "Avoid a carousel when a static list or native scroll snap is sufficient.",
    setup:
      "Attach the returned ref to a clipped viewport with a flex track. Connect labeled previous and next buttons to the API once ready.",
    alternatives: [],
    verify:
      "Exercise touch, keyboard controls, last slide, resize and reduced motion. Keep focus out of hidden content.",
  },
  dndkit: {
    purpose: "A drag-and-drop context for React.",
    use: "Use when draggable and droppable regions need one shared interaction boundary.",
    avoid:
      "Avoid for simple up/down buttons. A context alone supplies no sortable list or persistence.",
    setup:
      "Provide stable IDs. Add draggable and droppable hooks from the core package and update host state on a valid drop. Offer a keyboard alternative.",
    alternatives: [],
    verify:
      "Check touch, keyboard moves, cancellation, announcements, focus retention and drops outside a target.",
  },
  sonner: {
    purpose: "A shared renderer for transient toast notifications.",
    use: "Use for brief nonblocking confirmations.",
    avoid:
      "Avoid duplicate renderers and toast-only validation errors. Keep important messages in the page.",
    setup:
      "Mount one Toaster in a persistent client layout. Import toast separately from sonner and trigger it after successful actions.",
    alternatives: [],
    verify:
      "Navigate between pages and check for duplicate announcements, obscured actions, dismissal and reduced motion.",
  },
  rhf: {
    purpose: "Form state, registration and validation through useForm.",
    use: "Use for multiple fields, error state and controlled submission.",
    avoid:
      "Avoid a second form state manager or adding a resolver to a simple native form without need.",
    setup:
      "Register labeled fields and use handleSubmit. Associate inline errors with fields and handle server errors in the host.",
    alternatives: [],
    verify:
      "Exercise invalid submissions, error focus, keyboard submit, pending state, retries and duplicate submit protection.",
  },
  "tanstack-table": {
    purpose: "A headless table model for React rows and columns.",
    use: "Use when sorting, filtering or pagination requires coordinated state.",
    avoid:
      "Avoid for static data. The historical ID contains use-react-table but this pin exports useTable.",
    setup:
      "Supply stable data, column accessors and the required features. Render semantic headers and cells in the host. Wire sorting and filtering explicitly.",
    alternatives: ["tanstack-virtual"],
    verify:
      "Check sort order, aria-sort, empty results, row identity, pagination and mobile overflow.",
  },
  "tanstack-virtual": {
    purpose: "A hook to render a window of a long list.",
    use: "Use when measuring the list shows excessive DOM or scrolling cost.",
    avoid:
      "Avoid for short lists or when pagination suffices. Virtualization supplies no data fetching.",
    setup:
      "Provide count, getScrollElement and estimateSize. Size the inner spacer from getTotalSize and position visible rows using their offsets.",
    alternatives: ["tanstack-table"],
    verify:
      "Check variable heights, fast scrolling, resizing, restored scroll position and keyboard focus when rows unmount.",
  },
  "react-aria": {
    purpose: "A press-aware accessible Button primitive.",
    use: "Use when the host needs consistent mouse, touch and keyboard activation with custom styling.",
    avoid:
      "Avoid wrapping a second button or wiring duplicate click and press handlers.",
    setup:
      "Supply an accessible name and onPress. Style focus-visible, pressed and disabled states with host tokens.",
    alternatives: ["shadcn"],
    verify:
      "Exercise Space, Enter, pointer cancellation, disabled state, visible focus and the accessible name.",
  },
  panels: {
    purpose: "A resizable panel group for split workspaces.",
    use: "Use when users benefit from adjusting the proportions of adjacent panes.",
    avoid:
      "Avoid for a fixed grid or a narrow screen that needs a single pane.",
    setup:
      "Place Panel children and Separator controls from react-resizable-panels inside Group. Define orientation, size constraints and a compact layout.",
    alternatives: [],
    verify:
      "Resize by keyboard and pointer. Check minimum sizes, focus on separators, persistence and collapse at small widths.",
  },
  r3f: {
    purpose: "A React Three Fiber canvas with a box mesh.",
    use: "Use as a minimal starting scene in a compatible React 19 host.",
    avoid:
      "Avoid for static imagery, React 18, server-only rendering or devices without a viable graphics fallback.",
    setup:
      "Lazy-load in a sized client container after checking WebGL 2. Supply a static alternative. The cube has no controls, animation or model loader.",
    alternatives: [],
    verify:
      "Check first-load bytes, resize, context loss, navigation cleanup, low-power devices and the fallback without WebGL.",
  },
  phosphor: {
    purpose: "Named React icons with selectable weights.",
    use: "Use for weight changes such as regular to fill or a duotone treatment.",
    avoid: "Avoid mixing icon families for a single ordinary glyph.",
    setup:
      "Import the exact named export including its Icon suffix. Select weight, size and color on the element.",
    alternatives: ["lucide"],
    verify:
      "Compare selected and inactive states at actual size, confirm the accessible label and inspect bundle cost.",
  },
  autoanimate: {
    purpose: "Automatic transitions for children of a React container.",
    use: "Use for ordinary insertion, removal and reordering with stable keys.",
    avoid:
      "Avoid for choreographed timelines or children already driven by a motion system.",
    setup:
      "Attach the returned ref to one persistent parent. Keep stable child keys and honor the reduced-motion preference.",
    alternatives: ["motion"],
    verify:
      "Test rapid mutations, removal of a focused child, reduced motion and layout stability.",
  },
};

// Small usage fragments. Values and handlers such as rows and save belong to the host.
export const usage = {
  "shadcn/button": [
    "Styled button",
    '<Button type="button" onClick={save}>Save</Button>',
  ],
  "shadcn/dialog": [
    "Styled dialog",
    "<Dialog><DialogTrigger>Open</DialogTrigger><DialogContent><DialogTitle>Details</DialogTitle><DialogDescription>Review changes</DialogDescription></DialogContent></Dialog>",
  ],
  "motion/fade-up": ["Fade up", "<FadeUp><h2>Overview</h2></FadeUp>"],
  "magicui/animated-beam": [
    "Animated beam",
    "<AnimatedBeam containerRef={wrap} fromRef={start} toRef={end} />",
  ],
  "bklit/line-chart": [
    "Animated line chart",
    '<LineChart data={rows} animationDuration={reduce ? 0 : 500}><Line dataKey="value" /></LineChart>',
  ],
  "radix/dialog": [
    "Dialog",
    "<Dialog.Root><Dialog.Trigger>Open</Dialog.Trigger>{content}</Dialog.Root>",
  ],
  "floating/use-floating": [
    "Floating position",
    "const { refs, floatingStyles } = useFloating()",
  ],
  "recharts/line-chart": [
    "Line chart",
    '<LineChart width={320} height={160} data={rows}><Line dataKey="value" isAnimationActive={!reduce} /></LineChart>',
  ],
  "embla/carousel": [
    "Carousel",
    'import useEmbla from "./carousel"\nconst [viewport, api] = useEmbla({ loop: false })',
  ],
  "dndkit/dnd-context": [
    "Drag context",
    "<DndContext onDragEnd={move}>{children}</DndContext>",
  ],
  "sonner/toaster": ["Toaster", "<Toaster />"],
  "rhf/use-form": [
    "Form state",
    "const { register, handleSubmit, formState } = useForm()",
  ],
  "tanstack-table/use-react-table": [
    "Table model",
    'const table = useTable({ features: {}, data: rows, columns: [{ accessorKey: "value" }] })',
  ],
  "tanstack-virtual/use-virtualizer": [
    "Virtual list",
    "const list = useVirtualizer({ count, getScrollElement: () => parent.current, estimateSize: () => 36 })",
  ],
  "react-aria/button": [
    "Accessible button",
    "<Button onPress={save}>Save</Button>",
  ],
  "panels/group": [
    "Panel group",
    '<Group orientation="horizontal"><Panel>List</Panel><Separator /><Panel>Details</Panel></Group>',
  ],
  "r3f/cube": ["Cube", "<Cube />"],
  "autoanimate/use-auto-animate": [
    "Layout transitions",
    "const [parent] = useAutoAnimate()",
  ],
};

export const originals = {
  "animated-icons": [
    "Loading, success and error indicators",
    "Import icons.css. Use a decorative cf-state-icon with data-state beside visible live status text. Update both together.",
    "Exercise each state, announcements, inherited color and reduced motion.",
  ],
  "glass-navbar": [
    "Glass navbar surface",
    "Apply cf-glass-navbar to the host header and control data-navbar-compact. Keep navigation and geometry in the host. Optional refraction needs cleanup on unmount.",
    "Check contrast over real content, both themes, forced colors, reduced transparency, resizing and the CSS fallback.",
  ],
  "theme-switcher": [
    "Light and dark theme control",
    "Load the classic theme-init.js before paint under the host CSP. Map semantic colors and share one controller. Keep the React adapter under components/ui or adjust its relative imports.",
    "Check first paint, hydration, storage denial, rapid reversals and reduced motion.",
  ],
};
