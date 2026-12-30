---
sidebar: false
prev: false
next: false
order: 15
stage: "实践"
category: "视觉"
keyword: "backdrop-filter"
title: "制作玻璃导航"
description: "背景滤镜影响元素背后的画面。保留半透明底色，让底层纹理透出，也给不支持模糊的浏览器提供衬底。"
---

# 制作玻璃导航

[CSS 学习路线](/css.md#roadmap) / 实践 · 15 / 20

`backdrop-filter` · 视觉

背景滤镜影响元素背后的画面。保留半透明底色，让底层纹理透出，也给不支持模糊的浏览器提供衬底。

## 示例

```css
nav { background: rgb(8 30 45 / 75%); color: white; backdrop-filter: blur(16px); }
```

::: warning 常见错误
使用 filter 会一起模糊文字。
:::

## 动手练习

在图片上方比较模糊半径 0 和 16px。

---

[上一篇 · 制作圆形头像](./radius.md)　 · 　[下一篇 · 绘制渐变封面](./gradient.md)
