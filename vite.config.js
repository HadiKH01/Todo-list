// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Todo-app/', // 👈 must match the repo name exactly
  plugins: [react()],
})
