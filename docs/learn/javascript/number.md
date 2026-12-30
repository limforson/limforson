---
sidebar: false
prev: false
next: false
order: 3
stage: "基础"
category: "基础"
keyword: "Number()"
title: "转换数值并检查有效性"
description: "Number 尝试把完整字符串转换为数字，Number.isFinite 排除 NaN 和无穷值。"
---

# 转换数值并检查有效性

[JavaScript 学习路线](/javascript.md#roadmap) / 基础 · 03 / 20

`Number()` · 基础

Number 尝试把完整字符串转换为数字，Number.isFinite 排除 NaN 和无穷值。

## 示例

```javascript
const raw = '42'
const n = Number(raw)
console.log(raw.trim() !== '' && Number.isFinite(n)) // true
```

::: warning 常见错误
空字符串会被转换为零，必填校验要先检查原始文本。
:::

## 动手练习

依次测试空格、3.5、12px。

---

[上一篇 · 判断输入类型](./type.md)　 · 　[下一篇 · 保留有效的零值](./default.md)
