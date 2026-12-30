---
sidebar: false
prev: false
next: false
order: 10
stage: "进阶"
category: "布局"
keyword: "align-items"
title: "沿交叉轴对齐"
description: "一行不同高度的图标和文字可以用 center 对齐中心。切换到 baseline 时则优先对齐文本基线。"
---

# 沿交叉轴对齐

[CSS 学习路线](/css.md#roadmap) / 进阶 · 10 / 20

`align-items` · 布局

一行不同高度的图标和文字可以用 center 对齐中心。切换到 baseline 时则优先对齐文本基线。

## 示例

```css
.line { display: flex; align-items: center; }
```

::: warning 常见错误
改变主轴后，交叉轴也会随之变化。
:::

## 动手练习

用两个不同字号的词比较 center 和 baseline。

---

[上一篇 · 分配主轴剩余空间](./justify.md)　 · 　[下一篇 · 分开行与列](./gap.md)
