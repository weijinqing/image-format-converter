import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages部署需要的base路径，格式为"/仓库名称/"
  base: '/image-format-converter/'
})