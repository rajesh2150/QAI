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
    cors: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/jacoco': {
        target: 'http://localhost:63342',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/jacoco/, '/QAi/target/site/jacoco')
      }
    }
  }
})
