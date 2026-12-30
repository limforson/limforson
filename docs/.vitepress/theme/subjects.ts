// 学科首页的标题和导语，课程目录由文章自动生成。
export const subjects = {
  html: {
    title: 'HTML', label: '01 / STRUCTURE', intro: '用标签描述内容，让浏览器理解页面结构。',
  },
  css: {
    title: 'CSS', label: '02 / STYLE', intro: '从盒子到布局，观察每一条样式如何改变画面。',
  },
  javascript: {
    title: 'JavaScript', label: '03 / LOGIC', intro: '从一组数字出发，看代码如何筛选、转换和汇总数据。',
  }
}

// 路由只允许传入已配置的学科。
export type Topic = keyof typeof subjects
