---
sidebar: false
prev: false
next: false
order: 7
stage: "基础"
category: "字符串"
keyword: "includes()"
title: "匹配关键词"
description: "默认匹配区分大小写。检索英文标题时，先把标题和关键词转换为相同大小写，再判断是否包含。"
---

# 匹配关键词

[JavaScript 学习路线](/javascript.md#roadmap) / 基础 · 07 / 20

`includes()` · 字符串

默认匹配区分大小写。检索英文标题时，先把标题和关键词转换为相同大小写，再判断是否包含。

## 示例

```javascript
const title = 'Vue Basics'
console.log(title.toLowerCase().includes('vue')) // true
```

::: warning 常见错误
空字符串会匹配任意标题，需决定是否展示全部。
:::

## 动手练习

把关键词换成大写字符并统一转换。

---

[上一篇 · 清理搜索词](./trim.md)　 · 　[下一篇 · 列出可枚举字段](./keys.md)
