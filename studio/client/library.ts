// 每条记录分别保留已发布快照、未发布草稿和回收状态。
export interface Article {
  module: string
  title: string
  category: string
  description: string
  order: number
  stage: string
  keyword: string
  featured: boolean
  body: string
}
export interface RecordItem {
  id: string
  revision?: string
  live?: Article
  draft?: Article
  deleted?: boolean
}

// 列表显示草稿优先，路线排序只针对已发布版本。
export const modules = ['html', 'css', 'javascript', '笔记']
export const names: Record<string,string> = { html: 'HTML', css: 'CSS', javascript: 'JavaScript', 笔记: '开发笔记' }
export const stages = ['基础','进阶','实践']
// 编辑时使用副本，只有保存操作才替换对应版本。
export function article(row: RecordItem): Article {
  return (row.draft ?? row.live)!
}

// 同一阶段内按课次排列，尚未发布的新稿在其所属阶段显示。
export function compare(a: Article, b: Article) {
  return modules.indexOf(a.module) - modules.indexOf(b.module) ||
    stages.indexOf(a.stage) - stages.indexOf(b.stage) || a.order - b.order
}
