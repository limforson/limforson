---
sidebar: false
prev: false
next: false
order: 10
stage: "进阶"
category: "文本"
keyword: "<time>"
title: "为日期提供机器可读值"
description: "阅读时可以显示短日期，datetime 则保留明确的年份、月份和日期，方便脚本提取。"
---

# 为日期提供机器可读值

[HTML 学习路线](/html.md#roadmap) / 进阶 · 10 / 20

`<time>` · 文本

阅读时可以显示短日期，datetime 则保留明确的年份、月份和日期，方便脚本提取。

## 示例

```html
<time datetime="2026-12-29">12 月 29 日</time>
```

::: warning 常见错误
月份和日期要补齐两位，避免本地化分隔符。
:::

## 动手练习

给日期加上 09:30 和东八区偏移量。

---

[上一篇 · 标注搜索命中](./mark.md)　 · 　[下一篇 · 绑定字段和说明](./label.md)
