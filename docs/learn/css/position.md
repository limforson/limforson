---
sidebar: false
prev: false
next: false
order: 13
stage: "进阶"
category: "布局"
keyword: "position"
title: "让徽标贴住卡片"
description: "绝对定位脱离普通流。给卡片设置相对定位，它就能作为角标的定位参照。"
---

# 让徽标贴住卡片

[CSS 学习路线](/css.md#roadmap) / 进阶 · 13 / 20

`position` · 布局

绝对定位脱离普通流。给卡片设置相对定位，它就能作为角标的定位参照。

## 示例

```css
.card { position: relative; }
.badge { position: absolute; top: 8px; right: 8px; }
```

::: warning 常见错误
遗漏定位参照时角标可能跑到页面角落。
:::

## 动手练习

复制卡片，确认两个徽标分别跟随自己的容器。

---

[上一篇 · 建立弹性列轨道](./grid.md)　 · 　[下一篇 · 制作圆形头像](./radius.md)
