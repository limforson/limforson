---
sidebar: false
prev: false
next: false
order: 18
stage: "实践"
category: "实践"
keyword: "JSON.parse()"
title: "恢复本地偏好"
description: "存储中的文本需要解析为数据，解析成功后还要核对结构。下面只接受布尔值作为开关状态。"
---

# 恢复本地偏好

[JavaScript 学习路线](/javascript.md#roadmap) / 实践 · 18 / 20

`JSON.parse()` · 实践

存储中的文本需要解析为数据，解析成功后还要核对结构。下面只接受布尔值作为开关状态。

## 示例

```javascript
function readFlag(raw) {
  try { return JSON.parse(raw) === true }
  catch { return false }
}
console.log(readFlag('true')) // true
```

::: warning 常见错误
损坏的文本可能抛出语法异常，避免让偏好读取阻断整个页面。
:::

## 动手练习

分别传入空串、数字字符串和无效 JSON。

---

[上一篇 · 响应按钮点击](./event.md)　 · 　[下一篇 · 理解执行顺序](./promise.md)
