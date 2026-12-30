import { createContentLoader } from 'vitepress'

// 归档只收录正式笔记，按发布日期倒序排列，同一天优先展示精选。
const loader = createContentLoader('posts/*.md', {
  transform(pages) {
    return pages.map(({ url, frontmatter: meta }) => ({
      url,
      date: String(meta.published),
      tag: String(meta.topic),
      title: String(meta.title),
      description: String(meta.description),
      featured: Boolean(meta.featured)
    })).sort((a, b) => b.date.localeCompare(a.date) || Number(b.featured) - Number(a.featured))
  }
})

// VitePress 在构建时注入命名导出，类型与加载结果同步。
export declare const data: Awaited<ReturnType<typeof loader.load>>
export default loader
