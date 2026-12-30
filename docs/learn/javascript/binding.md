---
sidebar: false
prev: false
next: false
order: 1
stage: "基础"
category: "基础"
keyword: "const 与 let"
title: "区分绑定和对象内容"
description: "变量需要重新赋值时用 let。const 限制绑定本身，绑定的对象仍然可以修改属性。"
---

# 区分绑定和对象内容

[JavaScript 学习路线](/javascript.md#roadmap) / 基础 · 01 / 20

`const 与 let` · 基础

变量需要重新赋值时用 let。const 限制绑定本身，绑定的对象仍然可以修改属性。

## 示例

```javascript
const user = { name: 'Lin' }
user.name = 'Lim'
console.log(user.name) // Lim
```

::: warning 常见错误
尝试给 user 整体重新赋值会抛出错误。
:::

## 动手练习

把对象改为数组，用 push 添加一项。

---

[起点 · 返回学习路线](/javascript.md#roadmap)　 · 　[下一篇 · 判断输入类型](./type.md)
