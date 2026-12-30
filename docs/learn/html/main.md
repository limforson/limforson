---
sidebar: false
prev: false
next: false
order: 3
stage: "基础"
category: "结构"
keyword: "<main>"
title: "标记页面主体"
description: "导航和页脚会跨页重复。用 main 包住当前页面独有的内容，辅助技术可以直接跳到主体。"
---

# 标记页面主体

[HTML 学习路线](/html.md#roadmap) / 基础 · 03 / 20

`<main>` · 结构

导航和页脚会跨页重复。用 main 包住当前页面独有的内容，辅助技术可以直接跳到主体。

## 示例

```html
<a href="#content">跳到正文</a>
<main id="content" tabindex="-1">课程正文</main>
```

::: warning 常见错误
同时显示多个 main 会让主区域失去唯一性。
:::

## 动手练习

按 Tab 聚焦跳转链接，回车后确认焦点进入正文。

---

[上一篇 · 让手机按设备宽度排版](./head.md)　 · 　[下一篇 · 用标题组织大纲](./heading.md)
