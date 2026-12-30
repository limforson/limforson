---
sidebar: false
prev: false
next: false
order: 2
stage: "基础"
category: "基础"
keyword: "typeof"
title: "判断输入类型"
description: "表单值通常是字符串。运算前检查类型，能解释为什么加法会出现文本拼接。"
---

# 判断输入类型

[JavaScript 学习路线](/javascript.md#roadmap) / 基础 · 02 / 20

`typeof` · 基础

表单值通常是字符串。运算前检查类型，能解释为什么加法会出现文本拼接。

## 示例

```javascript
const count = '2'
console.log(typeof count, count + 1) // string 21
```

::: warning 常见错误
typeof null 返回 object，需要单独判断空值。
:::

## 动手练习

对数组调用 typeof，再用 Array.isArray 比较。

---

[上一篇 · 区分绑定和对象内容](./binding.md)　 · 　[下一篇 · 转换数值并检查有效性](./number.md)
