import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the same build works at a GitHub Pages project path
// (/<repo>/) and at a domain root. Nothing is fetched from an absolute origin.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 1024,
    cssCodeSplit: false,
    reportCompressedSize: true,
  },
});
