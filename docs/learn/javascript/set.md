---
sidebar: false
prev: false
next: false
order: 15
stage: "实践"
category: "实践"
keyword: "Set"
title: "去掉重复标签"
description: "集合按插入顺序保留唯一值，用展开运算符转回数组，适合生成笔记标签导航。"
---

# 去掉重复标签

[JavaScript 学习路线](/javascript.md#roadmap) / 实践 · 15 / 20

`Set` · 实践

集合按插入顺序保留唯一值，用展开运算符转回数组，适合生成笔记标签导航。

## 示例

```javascript
const tags = ['CSS', 'AI', 'CSS']
console.log([...new Set(tags)]) // ['CSS', 'AI']
```

::: warning 常见错误
两个字段相同的对象仍可能是不同引用，按标识去重应先取出标识。
:::

## 动手练习

加入小写 css，先统一大小写再去重。

---

[上一篇 · 按数值排序](./sort.md)　 · 　[下一篇 · 保存独立的计数状态](./closure.md)
