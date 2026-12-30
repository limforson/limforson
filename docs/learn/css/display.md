---
sidebar: false
prev: false
next: false
order: 7
stage: "基础"
category: "布局"
keyword: "display"
title: "切换为弹性布局"
description: "容器设置 flex 后，直接子元素成为弹性项目。默认主轴沿行方向，项目空间不足时通常会尝试收缩。"
---

# 切换为弹性布局

[CSS 学习路线](/css.md#roadmap) / 基础 · 07 / 20

`display` · 布局

容器设置 flex 后，直接子元素成为弹性项目。默认主轴沿行方向，项目空间不足时通常会尝试收缩。

## 示例

```css
.toolbar { display: flex; }
```

::: warning 常见错误
更深层的孙元素不会自动成为该容器的弹性项目。
:::

## 动手练习

把三个按钮放入工具栏，切换 flex 与 block。

---

[上一篇 · 设置可继承的行高](./type.md)　 · 　[下一篇 · 改变主轴方向](./axis.md)
