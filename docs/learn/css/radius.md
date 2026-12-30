---
sidebar: false
prev: false
next: false
order: 14
stage: "进阶"
category: "视觉"
keyword: "border-radius"
title: "制作圆形头像"
description: "横向和纵向百分比分别参照盒子的宽和高。用等宽高盒子配合图片裁切可以得到正圆。"
---

# 制作圆形头像

[CSS 学习路线](/css.md#roadmap) / 进阶 · 14 / 20

`border-radius` · 视觉

横向和纵向百分比分别参照盒子的宽和高。用等宽高盒子配合图片裁切可以得到正圆。

## 示例

```css
.avatar { width: 64px; aspect-ratio: 1; border-radius: 50%; object-fit: cover; }
```

::: warning 常见错误
不等宽高的盒子会呈现椭圆。
:::

## 动手练习

换一张横向照片，检查人物比例。

---

[上一篇 · 让徽标贴住卡片](./position.md)　 · 　[下一篇 · 制作玻璃导航](./glass.md)
