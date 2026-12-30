---
sidebar: false
prev: false
next: false
order: 1
stage: "基础"
category: "基础"
keyword: "选择器"
title: "缩小样式作用范围"
description: "空格匹配所有后代，大于号只匹配直接子元素。组件中用后者可以避免影响嵌套列表。"
---

# 缩小样式作用范围

[CSS 学习路线](/css.md#roadmap) / 基础 · 01 / 20

`选择器` · 基础

空格匹配所有后代，大于号只匹配直接子元素。组件中用后者可以避免影响嵌套列表。

## 示例

```css
.menu > li { color: teal; }
```

::: warning 常见错误
文字颜色仍会继承，不能据此判断内层元素也匹配了选择器。
:::

## 动手练习

在开发者工具中检查内层 li 的匹配规则。

---

[起点 · 返回学习路线](/css.md#roadmap)　 · 　[下一篇 · 判断哪条声明生效](./cascade.md)
