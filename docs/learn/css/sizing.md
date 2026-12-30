---
sidebar: false
prev: false
next: false
order: 3
stage: "基础"
category: "基础"
keyword: "box-sizing"
title: "控制盒子总宽度"
description: "border-box 把边框和内边距算进指定宽度。下面的内容区为 200 减去两侧各 17，即 166 像素。"
---

# 控制盒子总宽度

[CSS 学习路线](/css.md#roadmap) / 基础 · 03 / 20

`box-sizing` · 基础

border-box 把边框和内边距算进指定宽度。下面的内容区为 200 减去两侧各 17，即 166 像素。

## 示例

```css
.card { box-sizing: border-box; width: 200px; padding: 16px; border: 1px solid; }
```

::: warning 常见错误
外边距仍在指定宽度之外。
:::

## 动手练习

切换成 content-box，测量外框是否变成 234 像素。

---

[上一篇 · 判断哪条声明生效](./cascade.md)　 · 　[下一篇 · 扩大内容周围的留白](./padding.md)
