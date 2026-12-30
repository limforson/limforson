---
sidebar: false
prev: false
next: false
order: 16
stage: "实践"
category: "媒体"
keyword: "<picture>"
title: "按屏幕选择构图"
description: "浏览器依次判断 source 的媒体条件，找到匹配的图源后交给内部 img 展示，窄屏可以单独准备裁切图。"
---

# 按屏幕选择构图

[HTML 学习路线](/html.md#roadmap) / 实践 · 16 / 20

`<picture>` · 媒体

浏览器依次判断 source 的媒体条件，找到匹配的图源后交给内部 img 展示，窄屏可以单独准备裁切图。

## 示例

```html
<picture>
  <source media="(max-width: 600px)" srcset="small.jpg">
  <img src="wide.jpg" alt="海边灯塔">
</picture>
```

::: warning 常见错误
缺少 img 会使整组图片无法显示。
:::

## 动手练习

切换视口宽度，观察 img.currentSrc。

---

[上一篇 · 制作多组导航](./nav.md)　 · 　[下一篇 · 建立数据表头关联](./table.md)
