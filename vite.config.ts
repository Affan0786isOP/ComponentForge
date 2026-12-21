import { defineConfig } from 'vite';
import { globSync } from 'node:fs';
export default defineConfig({
  build: {
    rolldownOptions: { input: ['index.html', ...globSync('demos/**/*.html')] },
  },
});
