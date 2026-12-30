---
sidebar: false
prev: false
next: false
order: 13
stage: "进阶"
category: "交互"
keyword: "<button>"
title: "区分操作和提交"
description: "表单内的普通操作显式声明 type，保留一个提交按钮处理真正的提交。原生按钮支持键盘激活。"
---

# 区分操作和提交

[HTML 学习路线](/html.md#roadmap) / 进阶 · 13 / 20

`<button>` · 交互

表单内的普通操作显式声明 type，保留一个提交按钮处理真正的提交。原生按钮支持键盘激活。

## 示例

```html
<form><button type="button">预览</button><button type="submit">保存</button></form>
```

::: warning 常见错误
普通按钮省略类型可能触发表单提交。
:::

## 动手练习

用键盘分别激活两个按钮，比较页面行为。

---

[上一篇 · 启用邮箱校验](./input.md)　 · 　[下一篇 · 制作折叠提示](./details.md)
