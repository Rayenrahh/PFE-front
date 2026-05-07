import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    strictPort: true, // Will fail if port 5173 is in use
    proxy: {
      '/api': {
        target: 'http://localhost:7070',
        changeOrigin: true,
      }
    }
  },
})