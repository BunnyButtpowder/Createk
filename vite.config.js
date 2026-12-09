import { defineConfig } from 'vite';

// A unique id per build appended to every emitted asset filename.
// This guarantees each deploy produces brand-new asset URLs, so a stale
// (or poisoned) CDN/proxy cache entry keyed to an old filename can never
// be served in place of a new build — the new URL is always a cache miss.
const buildId = Date.now().toString(36);

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        entryFileNames: `assets/[name]-[hash]-${buildId}.js`,
        chunkFileNames: `assets/[name]-[hash]-${buildId}.js`,
        assetFileNames: `assets/[name]-[hash]-${buildId}[extname]`,
      },
    },
  },
});
