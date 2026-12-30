---
sidebar: false
prev: false
next: false
order: 19
stage: "实践"
category: "异步"
keyword: "Promise.then()"
title: "理解执行顺序"
description: "已兑现的 Promise 也会把回调排入微任务队列。当前同步任务运行完后才会处理该回调。"
---

# 理解执行顺序

[JavaScript 学习路线](/javascript.md#roadmap) / 实践 · 19 / 20

`Promise.then()` · 异步

已兑现的 Promise 也会把回调排入微任务队列。当前同步任务运行完后才会处理该回调。

## 示例

```javascript
console.log('A')
Promise.resolve().then(() => console.log('B'))
console.log('C') // 顺序 A C B
```

::: warning 常见错误
把函数调用结果交给 then 会导致函数立即执行。
:::

## 动手练习

再加一个零延迟定时器，预测输出顺序。

---

[上一篇 · 恢复本地偏好](./json.md)　 · 　[下一篇 · 并行读取独立数据](./async.md)
