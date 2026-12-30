---
sidebar: false
prev: false
next: false
order: 4
stage: "基础"
category: "基础"
keyword: "??"
title: "保留有效的零值"
description: "只有左侧为 null 或 undefined 时才取默认值，适用于数量、音量和可关闭的设置。"
---

# 保留有效的零值

[JavaScript 学习路线](/javascript.md#roadmap) / 基础 · 04 / 20

`??` · 基础

只有左侧为 null 或 undefined 时才取默认值，适用于数量、音量和可关闭的设置。

## 示例

```javascript
const volume = 0
console.log(volume ?? 50) // 0
```

::: warning 常见错误
使用逻辑或会把零、空字符串和 false 一起替换掉。
:::

## 动手练习

把音量换成 undefined 再运行。

---

[上一篇 · 转换数值并检查有效性](./number.md)　 · 　[下一篇 · 封装可复用计算](./function.md)
