---
sidebar: false
prev: false
next: false
order: 9
stage: "进阶"
category: "对象"
keyword: "可选链"
title: "安全读取嵌套字段"
description: "链上可能缺失的节点用问号点访问，遇到空值就停止求值并返回 undefined。"
---

# 安全读取嵌套字段

[JavaScript 学习路线](/javascript.md#roadmap) / 进阶 · 09 / 20

`可选链` · 对象

链上可能缺失的节点用问号点访问，遇到空值就停止求值并返回 undefined。

## 示例

```javascript
const post = {}
console.log(post.author?.name ?? '匿名') // 匿名
```

::: warning 常见错误
如果 post 本身也可能缺失，还需要在 post 后加可选链。
:::

## 动手练习

增加 author 并把 name 设为空字符串，观察输出。

---

[上一篇 · 列出可枚举字段](./keys.md)　 · 　[下一篇 · 逐项生成新数据](./map.md)
