---
sidebar: false
prev: false
next: false
order: 19
stage: "实践"
category: "动效"
keyword: "transition"
title: "实现可访问的悬停反馈"
description: "把过渡写在初始状态上，进入和离开时都能平滑变化。只在用户允许动画时应用位移。"
---

# 实现可访问的悬停反馈

[CSS 学习路线](/css.md#roadmap) / 实践 · 19 / 20

`transition` · 动效

把过渡写在初始状态上，进入和离开时都能平滑变化。只在用户允许动画时应用位移。

## 示例

```css
@media (prefers-reduced-motion: no-preference) {
  .link { transition: transform .2s; display: inline-block; }
  .link:is(:hover, :focus-visible) { transform: translateY(-3px); }
}
```

::: warning 常见错误
只给 hover 状态设置过渡，离开时会瞬间恢复。
:::

## 动手练习

用 Tab 聚焦链接，再模拟减少动态效果。

---

[上一篇 · 创建流动标题字号](./scale.md)　 · 　[下一篇 · 制作呼吸光标](./animation.md)
