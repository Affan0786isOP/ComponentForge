# React integration guidelines

Verify shadcn structure, Tailwind CSS and TypeScript. If absent, initialize shadcn with `npx shadcn@latest init` and follow framework-specific Tailwind and TypeScript setup. Resolve aliases and component/style directories from components.json and tsconfig. Use components/ui for reusable primitives (or map the equivalent alias) to ensure predictable imports. Install `npm install framer-motion` for animated state icons. Verify `@/lib/utils` exports cn.

Review component props, state, dependencies, providers, hooks, assets, responsive behavior and placement. Copy source and demo into appropriate directories. Use verified Unsplash images only if assets are required and lucide-react for icons where appropriate. Animated state icons require no images or extra icon library. Demo auto-toggle is not real application state: add controlled state before production use. Test reduced motion, light/dark mode and mobile.
