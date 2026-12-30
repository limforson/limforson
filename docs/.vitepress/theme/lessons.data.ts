import { createContentLoader } from 'vitepress'

// 从课程正文提取示例；只把速查所需字段传给客户端。
const loader = createContentLoader('learn/*/*.md', {
  includeSrc: true,
  render: true,
  transform(pages) {
    return pages.map(({ url, frontmatter, src, html }) => ({
      url,
      topic: url.split('/')[2],
      order: Number(frontmatter.order),
      stage: String(frontmatter.stage),
      title: String(frontmatter.title),
      category: String(frontmatter.category),
      keyword: String(frontmatter.keyword),
      description: String(frontmatter.description),
      // 只取本地 Markdown 首个代码块中由 Shiki 转义并着色的内容。
      highlighted: html?.match(/<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/)?.[1],
      code: src?.split('```')[1]?.split('\n').slice(1).join('\n').trim() ?? ''
    })).sort((a, b) => a.order - b.order)
  }
})

// VitePress 在构建时注入命名导出，类型与加载结果同步。
export declare const data: Awaited<ReturnType<typeof loader.load>>
export default loader
