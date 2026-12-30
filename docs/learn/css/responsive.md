---
sidebar: false
prev: false
next: false
order: 17
stage: "实践"
category: "响应式"
keyword: "@media"
title: "按宽度重排内容"
description: "先写单列布局，再在有足够空间时启用三列。断点由卡片可读宽度和间距共同决定。"
---

# 按宽度重排内容

[CSS 学习路线](/css.md#roadmap) / 实践 · 17 / 20

`@media` · 响应式

先写单列布局，再在有足够空间时启用三列。断点由卡片可读宽度和间距共同决定。

## 示例

```css
.cards { display: grid; gap: 16px; }
@media (min-width: 48rem) { .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
```

::: warning 常见错误
只测试桌面和手机会遗漏断点附近的拥挤状态。
:::

## 动手练习

在断点上下各移动一个像素，检查文字。

---

[上一篇 · 绘制渐变封面](./gradient.md)　 · 　[下一篇 · 创建流动标题字号](./scale.md)
