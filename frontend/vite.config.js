import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Writes dist/licenses.txt with the licenses of all bundled dependencies (linked from the
    // footer). Not .md: some browsers download text/markdown files instead of showing them.
    license: { fileName: 'licenses.txt' },
  },
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
