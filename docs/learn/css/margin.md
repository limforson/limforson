---
sidebar: false
prev: false
next: false
order: 5
stage: "基础"
category: "间距"
keyword: "margin-inline"
title: "让正文水平居中"
description: "在水平书写模式下，两侧自动外边距平分可用空间。用最大宽度限制长行，窄屏仍可缩小。"
---

# 让正文水平居中

[CSS 学习路线](/css.md#roadmap) / 基础 · 05 / 20

`margin-inline` · 间距

在水平书写模式下，两侧自动外边距平分可用空间。用最大宽度限制长行，窄屏仍可缩小。

## 示例

```css
main { max-width: 64ch; margin-inline: auto; }
```

::: warning 常见错误
元素已经占满可用宽度时看不到居中效果。
:::

## 动手练习

减小最大宽度，比较两边空白。

---

[上一篇 · 扩大内容周围的留白](./padding.md)　 · 　[下一篇 · 设置可继承的行高](./type.md)
