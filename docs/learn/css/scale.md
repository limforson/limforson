---
sidebar: false
prev: false
next: false
order: 18
stage: "实践"
category: "响应式"
keyword: "clamp()"
title: "创建流动标题字号"
description: "三个参数依次设置下限、期望值和上限。期望值同时使用根字号和视口宽度，随窗口连续变化。"
---

# 创建流动标题字号

[CSS 学习路线](/css.md#roadmap) / 实践 · 18 / 20

`clamp()` · 响应式

三个参数依次设置下限、期望值和上限。期望值同时使用根字号和视口宽度，随窗口连续变化。

## 示例

```css
h1 { font-size: clamp(2rem, 1rem + 4vw, 5rem); }
```

::: warning 常见错误
只使用 vw 可能让小屏标题变得过小。
:::

## 动手练习

缩放视口，找出字号停止变化的位置。

---

[上一篇 · 按宽度重排内容](./responsive.md)　 · 　[下一篇 · 实现可访问的悬停反馈](./motion.md)
