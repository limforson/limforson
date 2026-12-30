---
sidebar: false
prev: false
next: false
order: 9
stage: "进阶"
category: "布局"
keyword: "justify-content"
title: "分配主轴剩余空间"
description: "space-between 将多余空间均分到相邻项目之间。三个等宽元素会产生两个相等的间隔。"
---

# 分配主轴剩余空间

[CSS 学习路线](/css.md#roadmap) / 进阶 · 09 / 20

`justify-content` · 布局

space-between 将多余空间均分到相邻项目之间。三个等宽元素会产生两个相等的间隔。

## 示例

```css
.row { display: flex; justify-content: space-between; }
```

::: warning 常见错误
项目已经占满容器时没有多余空间可以分配。
:::

## 动手练习

移除两个项目，观察单个项目靠哪边。

---

[上一篇 · 改变主轴方向](./axis.md)　 · 　[下一篇 · 沿交叉轴对齐](./align.md)
