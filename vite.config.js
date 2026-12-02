import { defineConfig } from 'vite';

export default defineConfig({
  // Electron loads the production page through file://, so assets must be relative.
  base: './'
});
