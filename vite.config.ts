import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The site is a GitHub user site (https://jahiatislam887.github.io/), served from the domain root.
// A relative base ('./') keeps every asset path working at the root and in any sub-folder preview.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
