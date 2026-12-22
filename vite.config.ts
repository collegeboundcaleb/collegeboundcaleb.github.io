import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // Served from the root of collegeboundcaleb.github.io
  base: '/',
  plugins: [vue()],
})
