---
sidebar: false
prev: false
next: false
order: 12
stage: "进阶"
category: "数组"
keyword: "find()"
title: "按标识查找单条记录"
description: "从前往后测试，遇到第一个匹配项就停止。找不到时返回 undefined，可以配合可选链显示空状态。"
---

# 按标识查找单条记录

[JavaScript 学习路线](/javascript.md#roadmap) / 进阶 · 12 / 20

`find()` · 数组

从前往后测试，遇到第一个匹配项就停止。找不到时返回 undefined，可以配合可选链显示空状态。

## 示例

```javascript
const users = [{ id: 1, name: 'Lin' }]
console.log(users.find(u => u.id === 2)?.name ?? '未找到')
```

::: warning 常见错误
字符串编号和数字编号严格比较时不会相等。
:::

## 动手练习

把目标编号改成 1，再改成字符串 1。

---

[上一篇 · 保留匹配的项目](./filter.md)　 · 　[下一篇 · 累加购物车金额](./reduce.md)
