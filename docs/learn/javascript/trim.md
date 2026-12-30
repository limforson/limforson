---
sidebar: false
prev: false
next: false
order: 6
stage: "基础"
category: "字符串"
keyword: "trim()"
title: "清理搜索词"
description: "trim 返回去掉两端空白的新字符串，内部间隔保持原样。保留原始输入可让用户继续编辑。"
---

# 清理搜索词

[JavaScript 学习路线](/javascript.md#roadmap) / 基础 · 06 / 20

`trim()` · 字符串

trim 返回去掉两端空白的新字符串，内部间隔保持原样。保留原始输入可让用户继续编辑。

## 示例

```javascript
const raw = '  CSS Grid  '
console.log(raw.trim()) // CSS Grid
```

::: warning 常见错误
字符串不可变，忽略返回值不会修改原变量。
:::

## 动手练习

对只有空白的输入进行判空。

---

[上一篇 · 封装可复用计算](./function.md)　 · 　[下一篇 · 匹配关键词](./includes.md)
