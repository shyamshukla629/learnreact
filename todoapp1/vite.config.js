import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server:{
    proxy:{
      "/api":{
        target:"http://172.16.20.24:5500",
        changeOrigin:true,
      },
    }
  }
})