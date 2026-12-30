---
sidebar: false
prev: false
next: false
order: 2
stage: "基础"
category: "基础"
keyword: "层叠"
title: "判断哪条声明生效"
description: "同一来源、层和重要性下，浏览器先比较选择器优先级。优先级相同时，靠后的声明胜出。"
---

# 判断哪条声明生效

[CSS 学习路线](/css.md#roadmap) / 基础 · 02 / 20

`层叠` · 基础

同一来源、层和重要性下，浏览器先比较选择器优先级。优先级相同时，靠后的声明胜出。

## 示例

```css
.note { color: blue; }
p.note { color: green; }
```

::: warning 常见错误
交换这两行不能让第一条胜出，元素选择器增加了优先级。
:::

## 动手练习

把两条都改为 .note 并交换顺序。

---

[上一篇 · 缩小样式作用范围](./selector.md)　 · 　[下一篇 · 控制盒子总宽度](./sizing.md)
