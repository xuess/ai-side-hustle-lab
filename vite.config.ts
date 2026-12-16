import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 使用相对 base：既支持 GitHub Pages 项目子路径（/ai-side-hustle-lab/），
// 也支持本地 dev/preview 和自定义域名。
export default defineConfig({
  base: './',
  plugins: [react()],
})
