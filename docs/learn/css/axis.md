---
sidebar: false
prev: false
next: false
order: 8
stage: "进阶"
category: "布局"
keyword: "flex-direction"
title: "改变主轴方向"
description: "row 沿书写行方向排列，column 沿块方向排列。主轴变化后，justify-content 的作用方向也会改变。"
---

# 改变主轴方向

[CSS 学习路线](/css.md#roadmap) / 进阶 · 08 / 20

`flex-direction` · 布局

row 沿书写行方向排列，column 沿块方向排列。主轴变化后，justify-content 的作用方向也会改变。

## 示例

```css
.panel { display: flex; flex-direction: column; min-height: 240px; }
```

::: warning 常见错误
反向排列不会同步改变键盘焦点顺序。
:::

## 动手练习

加入 justify-content: center，比较两个方向。

---

[上一篇 · 切换为弹性布局](./display.md)　 · 　[下一篇 · 分配主轴剩余空间](./justify.md)
