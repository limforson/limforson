---
sidebar: false
prev: false
next: false
order: 8
stage: "进阶"
category: "对象"
keyword: "Object.keys()"
title: "列出可枚举字段"
description: "返回对象自身可枚举的字符串键。遍历这些键可以为每个字段生成一行说明。"
---

# 列出可枚举字段

[JavaScript 学习路线](/javascript.md#roadmap) / 进阶 · 08 / 20

`Object.keys()` · 对象

返回对象自身可枚举的字符串键。遍历这些键可以为每个字段生成一行说明。

## 示例

```javascript
const info = { name: 'Lin', age: 20 }
console.log(Object.keys(info)) // ['name', 'age']
```

::: warning 常见错误
传入 null 或 undefined 会抛出错误。
:::

## 动手练习

用空对象作兜底，处理尚未加载的资料。

---

[上一篇 · 匹配关键词](./includes.md)　 · 　[下一篇 · 安全读取嵌套字段](./optional.md)
