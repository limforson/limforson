import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 独立构建后台，静态博客不打包管理组件。
export default defineConfig({
  root: 'studio/client',
  plugins: [vue()],
  build: { outDir: '../dist', emptyOutDir: true }
})
