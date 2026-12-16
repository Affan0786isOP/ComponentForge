import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        vanilla: resolve('demos/theme-switcher/demo.html'),
        react: resolve('demos/theme-switcher/react.html'),
      },
    },
  },
});
