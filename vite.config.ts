import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/To-Do-List',
  server: {
    host: true, // listen on all addresses (0.0.0.0) so LAN devices can access
  },
  preview: {
    host: true, // allow external access for `vite preview`
  },
})

