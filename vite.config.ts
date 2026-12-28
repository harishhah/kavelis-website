import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // Bundled into the prerender build: these packages do not load as plain Node modules.
  ssr: { noExternal: ['react-router-dom', 'react-router', '@remix-run/router', 'lucide-react'] },
  build: isSsrBuild
    ? { copyPublicDir: false, emptyOutDir: true }
    : {
        sourcemap: false,
        // Read by scripts/prerender.mjs to preload each route's own code.
        manifest: 'route-manifest.json',
        rollupOptions: {
          output: {
            manualChunks: {
              vendor: ['react', 'react-dom', 'react-router-dom'],
            },
          },
        },
      },
}))
