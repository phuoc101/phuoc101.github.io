import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// This repository is a GitHub "user site" (phuoc101.github.io), so the app is
// served from the root path. If you fork it into a project site, set
// `base: '/your-repo-name/'` here instead.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          markdown: ['react-markdown', 'remark-gfm', 'yaml'],
        },
      },
    },
  },
});
