---
sidebar: false
prev: false
next: false
order: 20
stage: "实践"
category: "动效"
keyword: "@keyframes"
title: "制作呼吸光标"
description: "关键帧描述不同时刻的样式，alternate 让下一轮从终点返回起点，避免突然跳回。"
---

# 制作呼吸光标

[CSS 学习路线](/css.md#roadmap) / 实践 · 20 / 20

`@keyframes` · 动效

关键帧描述不同时刻的样式，alternate 让下一轮从终点返回起点，避免突然跳回。

## 示例

```css
@keyframes pulse { from { opacity: 1; } to { opacity: .35; } }
@media (prefers-reduced-motion: no-preference) { .cursor { animation: pulse 2s ease-in-out infinite alternate; } }
```

::: warning 常见错误
动画名称和关键帧名称不一致时没有效果。
:::

## 动手练习

去掉 alternate，观察每轮交界处。

---

[上一篇 · 实现可访问的悬停反馈](./motion.md)　 · 　[完成 · 返回学习路线](/css.md#roadmap)
