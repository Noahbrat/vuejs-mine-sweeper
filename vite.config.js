import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // Relative base so the build works under any sub-path (e.g. GitHub Pages /vuejs-mine-sweeper/)
  base: './',
  plugins: [vue()],
  server: {
    port: 8080
  }
})
