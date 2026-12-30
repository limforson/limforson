---
sidebar: false
prev: false
next: false
order: 13
stage: "进阶"
category: "数组"
keyword: "reduce()"
title: "累加购物车金额"
description: "初始值作为第一次调用的累加器，每轮计算结果传给下一轮。金额用整数分计算，最后再格式化。"
---

# 累加购物车金额

[JavaScript 学习路线](/javascript.md#roadmap) / 进阶 · 13 / 20

`reduce()` · 数组

初始值作为第一次调用的累加器，每轮计算结果传给下一轮。金额用整数分计算，最后再格式化。

## 示例

```javascript
const cents = [120, 250, 30]
console.log(cents.reduce((sum, n) => sum + n, 0)) // 400
```

::: warning 常见错误
空数组不传初始值会抛出异常。
:::

## 动手练习

移除所有商品，检查总额是否回到零。

---

[上一篇 · 按标识查找单条记录](./find.md)　 · 　[下一篇 · 按数值排序](./sort.md)
