// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy any request starting with /apis to https://apis.ccbp.in
      '/apis': {
        target: 'https://apis.ccbp.in',
        changeOrigin: true,
        secure: true, // recommended for valid HTTPS target; set to false only if you have cert issues
        rewrite: (path) => path.replace(/^\/apis/, ''), // /apis/login -> /login on target
      },
    },
  },
})
