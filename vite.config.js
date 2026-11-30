import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base "./" keeps every path relative so the build works inside a github pages sub folder
export default defineConfig({
  base: './',
  plugins: [react()],
  // firebase makes the one bundle a little big, that is expected
  build: { chunkSizeWarningLimit: 700 },
})
