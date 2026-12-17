import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Для GitHub Pages з іменем репозиторію замініть на '/visitka/'.
  // Для Netlify / Cloudflare Pages / Vercel залиште '/'.
  base: '/',
  plugins: [react(), tailwindcss()],
})