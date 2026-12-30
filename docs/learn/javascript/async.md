---
sidebar: false
prev: false
next: false
order: 20
stage: "实践"
category: "异步"
keyword: "async / await"
title: "并行读取独立数据"
description: "互不依赖的请求可以先同时发起，再等待全部成功。Promise.all 按输入顺序返回结果，即使完成顺序不同。"
---

# 并行读取独立数据

[JavaScript 学习路线](/javascript.md#roadmap) / 实践 · 20 / 20

`async / await` · 异步

互不依赖的请求可以先同时发起，再等待全部成功。Promise.all 按输入顺序返回结果，即使完成顺序不同。

## 示例

```javascript
async function load() {
  const [a, b] = await Promise.all([Promise.resolve(2), Promise.resolve(3)])
  return a + b
}
load().then(console.log).catch(console.error) // 5
```

::: warning 常见错误
其中一个任务拒绝会让整体拒绝，其他已启动的任务不会自动取消。
:::

## 动手练习

把第一个任务改成 Promise.reject，观察错误处理。

---

[上一篇 · 理解执行顺序](./promise.md)　 · 　[完成 · 返回学习路线](/javascript.md#roadmap)
