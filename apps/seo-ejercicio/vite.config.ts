import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// el watch usa polling para que funcione el hot reload dentro del contenedor
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    watch: { usePolling: true },
  },
})
