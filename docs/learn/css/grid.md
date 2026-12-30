---
sidebar: false
prev: false
next: false
order: 12
stage: "进阶"
category: "布局"
keyword: "grid-template-columns"
title: "建立弹性列轨道"
description: "第一列固定为 180 像素，第二列拿走剩余空间。minmax 的零下限允许长内容所在的轨道缩小。"
---

# 建立弹性列轨道

[CSS 学习路线](/css.md#roadmap) / 进阶 · 12 / 20

`grid-template-columns` · 布局

第一列固定为 180 像素，第二列拿走剩余空间。minmax 的零下限允许长内容所在的轨道缩小。

## 示例

```css
.layout { display: grid; grid-template-columns: 180px minmax(0, 1fr); }
```

::: warning 常见错误
轨道能缩小不代表长单词会断行，正文还需处理换行。
:::

## 动手练习

加入长网址并设置 overflow-wrap: anywhere。

---

[上一篇 · 分开行与列](./gap.md)　 · 　[下一篇 · 让徽标贴住卡片](./position.md)
