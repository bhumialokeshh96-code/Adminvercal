import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // ← '/admin/' se '/' karo
  server: {
    proxy: {
      '/api': {
        target: 'https://smspaisav8.onrender.com',
        changeOrigin: true,
      }
    }
  }
})