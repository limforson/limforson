---
sidebar: false
prev: false
next: false
order: 14
stage: "进阶"
category: "数组"
keyword: "sort()"
title: "按数值排序"
description: "比较函数返回负数表示前者排在后者之前。先复制数组，可以保留原始展示顺序。"
---

# 按数值排序

[JavaScript 学习路线](/javascript.md#roadmap) / 进阶 · 14 / 20

`sort()` · 数组

比较函数返回负数表示前者排在后者之前。先复制数组，可以保留原始展示顺序。

## 示例

```javascript
const scores = [12, 3, 20]
console.log([...scores].sort((a, b) => a - b)) // [3, 12, 20]
```

::: warning 常见错误
默认排序会按字符串比较，且 sort 会修改调用数组。
:::

## 动手练习

改成降序并打印原数组。

---

[上一篇 · 累加购物车金额](./reduce.md)　 · 　[下一篇 · 去掉重复标签](./set.md)
