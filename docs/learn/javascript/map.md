---
sidebar: false
prev: false
next: false
order: 10
stage: "进阶"
category: "数组"
keyword: "map()"
title: "逐项生成新数据"
description: "回调每次返回一个新元素，适合把文章列表转换为标题列表。原数组的长度和位置关系得到保留。"
---

# 逐项生成新数据

[JavaScript 学习路线](/javascript.md#roadmap) / 进阶 · 10 / 20

`map()` · 数组

回调每次返回一个新元素，适合把文章列表转换为标题列表。原数组的长度和位置关系得到保留。

## 示例

```javascript
const list = [{ title: 'Vue' }, { title: 'CSS' }]
console.log(list.map(item => item.title)) // ['Vue', 'CSS']
```

::: warning 常见错误
箭头函数使用花括号包裹语句时需要显式 return。
:::

## 动手练习

把每个标题补上从 1 开始的编号。

---

[上一篇 · 安全读取嵌套字段](./optional.md)　 · 　[下一篇 · 保留匹配的项目](./filter.md)
