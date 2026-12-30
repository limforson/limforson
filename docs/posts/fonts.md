---
title: 中文标题只用了八个字，需要下载整套字体吗？
published: "2026-12-29"
topic: CSS
featured: true
description: 从八个字的标题出发，试着缩小中文字体文件，再用浏览器验证实际节省的流量。
---

# 中文标题只用了八个字，需要下载整套字体吗？

假设首页只有「前端开发工具笔记」这八个字需要一款特殊字体。正文沿用系统字体，这时可以给标题单独做一份字体子集。

## 先确定哪些字不会变

把最终标题复制到 [minifyFont](https://github.com/limforson/minifyFont) 中精简字库。注意全角标点和半角标点是不同字符。标题如果还有年份，建议一次收齐 0 到 9。

先检查字体许可是否允许修改和网页嵌入。下面假设已经准备好 WOFF2 文件。

```css
/* 仅让固定标题加载子集，新增字符交给后备字体。 */
@font-face {
  font-family: "NoteTitle";
  src: url("/fonts/title.woff2") format("woff2");
  font-display: swap;
}

.site-title {
  font-family: "NoteTitle", "Songti SC", serif;
}
```

## 怎样确认真的省了流量？

打开浏览器网络面板，禁用缓存，按 Font 筛选后重新加载。比较替换前后的传输字节数。如果完整字体也被下载了，检查页面有没有预加载旧文件。

最后把标题末尾加一个「！」。如果它明显更细或更矮，检查开发者工具里的实际渲染字体。对经常变化的文章标题，维护字表的成本可能更高，我会优先选系统字体。
