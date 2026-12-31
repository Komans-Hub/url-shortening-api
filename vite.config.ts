import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type { PreviewServer, ViteDevServer } from 'vite'
import shorten from './api/shorten.ts'

function mountProxy(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/api/shorten', shorten)
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    { name: 'shortening-proxy', configureServer: mountProxy, configurePreviewServer: mountProxy },
  ],
  test: {
    maxWorkers: 2,
    testTimeout: 15000,
    environment: 'jsdom',
    setupFiles: ['./src/testSetup.ts'],
    restoreMocks: true,
    unstubGlobals: true,
  },
})
