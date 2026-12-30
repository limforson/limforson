---
sidebar: false
prev: false
next: false
order: 16
stage: "实践"
category: "函数"
keyword: "闭包"
title: "保存独立的计数状态"
description: "返回的函数仍能访问创建它时的局部变量。每次调用工厂函数会建立独立的计数环境。"
---

# 保存独立的计数状态

[JavaScript 学习路线](/javascript.md#roadmap) / 实践 · 16 / 20

`闭包` · 函数

返回的函数仍能访问创建它时的局部变量。每次调用工厂函数会建立独立的计数环境。

## 示例

```javascript
function counter() {
  let n = 0
  return () => ++n
}
const next = counter()
console.log(next(), next()) // 1 2
```

::: warning 常见错误
每次计数都重新调用 counter 会丢失上一轮状态。
:::

## 动手练习

再创建一个计数器并交替调用。

---

[上一篇 · 去掉重复标签](./set.md)　 · 　[下一篇 · 响应按钮点击](./event.md)
