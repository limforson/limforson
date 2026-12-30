---
sidebar: false
prev: false
next: false
order: 15
stage: "实践"
category: "结构"
keyword: "<nav>"
title: "制作多组导航"
description: "当页面同时存在主导航和章节目录时，给每个导航地标一个明确的可访问名称，读者就能区分它们。"
---

# 制作多组导航

[HTML 学习路线](/html.md#roadmap) / 实践 · 15 / 20

`<nav>` · 结构

当页面同时存在主导航和章节目录时，给每个导航地标一个明确的可访问名称，读者就能区分它们。

## 示例

```html
<nav aria-label="章节"><a href="#intro">简介</a></nav>
<h2 id="intro">简介</h2>
```

::: warning 常见错误
把所有链接都包进独立 nav 会制造过多地标。
:::

## 动手练习

再增加一组名为主站的导航。

---

[上一篇 · 制作折叠提示](./details.md)　 · 　[下一篇 · 按屏幕选择构图](./picture.md)
