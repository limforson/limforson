---
sidebar: false
prev: false
next: false
order: 12
stage: "进阶"
category: "表单"
keyword: "<input>"
title: "启用邮箱校验"
description: "email 提供基本格式约束，required 同时拦截空值。浏览器在正常提交表单时执行约束校验。"
---

# 启用邮箱校验

[HTML 学习路线](/html.md#roadmap) / 进阶 · 12 / 20

`<input>` · 表单

email 提供基本格式约束，required 同时拦截空值。浏览器在正常提交表单时执行约束校验。

## 示例

```html
<form><label>邮箱<input type="email" name="email" required></label><button>检查</button></form>
```

::: warning 常见错误
格式通过不能证明邮箱存在，服务端仍要校验。
:::

## 动手练习

分别提交空值、abc 和 a@example.com。

---

[上一篇 · 绑定字段和说明](./label.md)　 · 　[下一篇 · 区分操作和提交](./button.md)
