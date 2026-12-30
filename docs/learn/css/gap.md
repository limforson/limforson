---
sidebar: false
prev: false
next: false
order: 11
stage: "进阶"
category: "间距"
keyword: "gap"
title: "分开行与列"
description: "在网格中，第一个值指定行间隔，第二个指定列间隔，边缘不会自动增加留白。"
---

# 分开行与列

[CSS 学习路线](/css.md#roadmap) / 进阶 · 11 / 20

`gap` · 间距

在网格中，第一个值指定行间隔，第二个指定列间隔，边缘不会自动增加留白。

## 示例

```css
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 24px; }
```

::: warning 常见错误
同时保留子项外边距会让视觉间距比预期大。
:::

## 动手练习

放入四个元素，交换两个间距值。

---

[上一篇 · 沿交叉轴对齐](./align.md)　 · 　[下一篇 · 建立弹性列轨道](./grid.md)
