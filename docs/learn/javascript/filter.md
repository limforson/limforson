---
sidebar: false
prev: false
next: false
order: 11
stage: "进阶"
category: "数组"
keyword: "filter()"
title: "保留匹配的项目"
description: "回调返回真值时保留当前元素。新数组的顺序与输入相同，没有匹配时返回空数组。"
---

# 保留匹配的项目

[JavaScript 学习路线](/javascript.md#roadmap) / 进阶 · 11 / 20

`filter()` · 数组

回调返回真值时保留当前元素。新数组的顺序与输入相同，没有匹配时返回空数组。

## 示例

```javascript
const ids = [1, 2, 3, 4]
console.log(ids.filter(n => n % 2 === 0)) // [2, 4]
```

::: warning 常见错误
对象元素仍然共享引用，修改结果中的对象会影响原数据。
:::

## 动手练习

改为保留大于 10 的项并检查长度。

---

[上一篇 · 逐项生成新数据](./map.md)　 · 　[下一篇 · 按标识查找单条记录](./find.md)
