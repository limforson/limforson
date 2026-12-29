import { defineConfig } from 'vitepress'
import { defineTeekConfig } from 'vitepress-theme-teek/config'

// 线上使用项目子路径，本地预览保留根路径。
const site = process.env.BLOG_URL

// 文章使用 Teek 排版，首页由独立页面控制。
export default defineConfig({
  extends: defineTeekConfig({ author: { name: 'limforson' } }),
  base: site ? new URL(site).pathname : '/',
  sitemap: site ? { hostname: site } : undefined,
  lang: 'zh-CN',
  title: 'limforson',
  description: '前端、字体与开发工具笔记',
  themeConfig: {
    // 索引随站点生成，搜索无需外部服务。
    search: { provider: 'local' },
    outline: { label: '本页目录' },
    nav: [
      { text: '笔记', link: '/' },
      { text: 'GitHub', link: 'https://github.com/limforson' }
    ]
  }
})
