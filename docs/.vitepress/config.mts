import { defineConfig } from 'vitepress'
import { defineTeekConfig } from 'vitepress-theme-teek/config'

// 线上使用项目子路径，本地预览保留根路径。
const site = process.env.BLOG_URL
const base = site ? new URL(site).pathname : '/'

// 文章使用 Teek 排版，首页由独立页面控制。
export default defineConfig({
  extends: defineTeekConfig({ author: { name: 'limforson' } }),
  base,
  // 标签页图标跟随站点根路径，兼容嵌套课程页。
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'favicon.svg' }]],
  sitemap: site ? { hostname: site } : undefined,
  lang: 'zh-CN',
  title: 'limforson',
  description: '前端、字体与开发工具笔记',
  themeConfig: {
    // 索引随站点生成，搜索无需外部服务。
    search: { provider: 'local' },
    outline: { label: '本页目录' },
    nav: [
      { text: '首页', link: '/' },
      // 课程主页和对应的详情路径共享学科选中态。
      {
        text: '三剑客',
        activeMatch: '^/(?:learn/)?(?:html|css|javascript)(?:/|$)',
        items: [
          { text: 'HTML', link: '/html.html', activeMatch: '^/(?:html$|learn/html/)' },
          { text: 'CSS', link: '/css.html', activeMatch: '^/(?:css$|learn/css/)' },
          { text: 'JavaScript', link: '/javascript.html', activeMatch: '^/(?:javascript$|learn/javascript/)' }
        ]
      },
      { text: '笔记', link: '/notes.html' },
      { text: 'GitHub', link: 'https://github.com/limforson' },
      { text: '后台', link: 'https://limforson-studio.ai-tech-daily.workers.dev/', target: '_self', noIcon: true }
    ]
  }
})
