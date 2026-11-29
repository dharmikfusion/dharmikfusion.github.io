import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds into app/dist; scripts/postbuild.mjs copies the result to the repo root,
// which is what GitHub Pages serves. Images and videos stay in /images and /videos.
export default defineConfig({
  plugins: [react()],
  base: '/',
  publicDir: false,
  build: { outDir: 'dist', emptyOutDir: true, assetsDir: 'assets' },
  server: { fs: { allow: ['..'] } },
});
