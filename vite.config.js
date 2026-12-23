import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    license: true,
    rollupOptions: {
      input: {
        studio: resolve('examples/spatial-studio/index.html'),
        card: resolve('examples/spatial-card/index.html'),
      },
    },
  },
});
