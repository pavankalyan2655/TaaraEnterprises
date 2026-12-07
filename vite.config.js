import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))
const pages = [
  'index.html',
  'about/index.html',
  'services/index.html',
  'projects/index.html',
  'contact/index.html',
  'services/software-development/index.html',
  'services/web-design/index.html',
  'services/ui-ux-design/index.html',
  'services/backend-development/index.html',
  'services/system-architecture/index.html',
  'services/application-maintenance/index.html',
]

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: pages.map((page) => resolve(root, page)),
    },
  },
})
