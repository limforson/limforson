---
sidebar: false
prev: false
next: false
order: 19
stage: "实践"
category: "表单"
keyword: "<form>"
title: "制作站内搜索表单"
description: "GET 提交会把有名称的成功控件编码进查询字符串。用户可以收藏查询地址，目标页面负责读取参数。"
---

# 制作站内搜索表单

[HTML 学习路线](/html.md#roadmap) / 实践 · 19 / 20

`<form>` · 表单

GET 提交会把有名称的成功控件编码进查询字符串。用户可以收藏查询地址，目标页面负责读取参数。

## 示例

```html
<form action="/search" method="get">
<label>关键词<input name="q" required></label><button>搜索</button>
</form>
```

::: warning 常见错误
只有 id 没有 name 的输入值不会出现在查询中。
:::

## 动手练习

输入两个带空格的单词，观察生成的查询参数。

---

[上一篇 · 提交稳定的选项值](./select.md)　 · 　[下一篇 · 制作模态确认框](./dialog.md)
