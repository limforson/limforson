---
sidebar: false
prev: false
next: false
order: 5
stage: "基础"
category: "基础"
keyword: "函数参数"
title: "封装可复用计算"
description: "函数把输入参数和返回值分开。默认参数仅在省略参数或明确传入 undefined 时生效。"
---

# 封装可复用计算

[JavaScript 学习路线](/javascript.md#roadmap) / 基础 · 05 / 20

`函数参数` · 基础

函数把输入参数和返回值分开。默认参数仅在省略参数或明确传入 undefined 时生效。

## 示例

```javascript
function total(price, qty = 1) { return price * qty }
console.log(total(12), total(12, 0)) // 12 0
```

::: warning 常见错误
只在函数内部打印而没有 return，调用者拿到 undefined。
:::

## 动手练习

增加一个可选的折扣参数。

---

[上一篇 · 保留有效的零值](./default.md)　 · 　[下一篇 · 清理搜索词](./trim.md)
