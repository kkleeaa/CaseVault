import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' lets the built site open from any folder
export default defineConfig({
  plugins: [react()],
  base: './',
})
