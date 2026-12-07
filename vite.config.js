import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Sur GitHub Pages le site est servi sous /Portfolio/ (variable définie par le workflow)
  base: process.env.BASE_PATH || '/',
  build: {
    // Three.js est chargé à part, seulement quand les scènes 3D s'affichent
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: (id) => (id.includes('node_modules/three/') ? 'three' : undefined),
      },
    },
  },
})
