import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/chat': 'http://localhost:3000',
      '/generate-text': 'http://localhost:3000',
      '/generate-from-document': 'http://localhost:3000',
    },
  },
})
