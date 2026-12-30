---
sidebar: false
prev: false
next: false
order: 1
stage: "基础"
category: "结构"
keyword: "doctype"
title: "声明标准模式"
description: "浏览器先读文档类型，再解析根元素。现代 HTML 用短声明让旧页面兼容规则退出，lang 则帮助读屏软件选择发音。"
---

# 声明标准模式

[HTML 学习路线](/html.md#roadmap) / 基础 · 01 / 20

`doctype` · 结构

浏览器先读文档类型，再解析根元素。现代 HTML 用短声明让旧页面兼容规则退出，lang 则帮助读屏软件选择发音。

## 示例

```html
<!doctype html>
<html lang="zh-CN"><head><title>笔记</title></head><body>你好</body></html>
```

::: warning 常见错误
把声明写到正文里已经太晚，浏览器可能已进入怪异模式。
:::

## 动手练习

在控制台读取 document.compatMode，标准模式应为 CSS1Compat。

---

[起点 · 返回学习路线](/html.md#roadmap)　 · 　[下一篇 · 让手机按设备宽度排版](./head.md)
