import { defineConfig } from 'vite'

export default defineConfig({
  base: '/ads-platform/',
  server: {
    port: 5173,
    host: true
  },
  build: {
    target: 'esnext',
    minify: 'terser',
    sourcemap: false
  }
})
