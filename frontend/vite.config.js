import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

const allowedDirectories = ['./', '../shared'].map((path) => fileURLToPath(new URL(path, import.meta.url)))
const proxy = { '/api': `http://127.0.0.1:${process.env.BACKEND_PORT || 4000}` }

export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: { fs: { allow: allowedDirectories }, proxy },
  preview: { proxy },
})
