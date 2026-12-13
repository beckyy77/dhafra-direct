import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './' keeps the build working on any static host (GitHub Pages, Netlify, Vercel)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
