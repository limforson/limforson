---
sidebar: false
prev: false
next: false
order: 11
stage: "进阶"
category: "表单"
keyword: "<label>"
title: "绑定字段和说明"
description: "label 的 for 与控件 id 匹配后，点击说明也能聚焦输入框，读屏时还能得到字段名称。"
---

# 绑定字段和说明

[HTML 学习路线](/html.md#roadmap) / 进阶 · 11 / 20

`<label>` · 表单

label 的 for 与控件 id 匹配后，点击说明也能聚焦输入框，读屏时还能得到字段名称。

## 示例

```html
<label for="nick">昵称</label>
<input id="nick" name="nickname">
```

::: warning 常见错误
for 匹配 id，误填 name 会导致关联失败。
:::

## 动手练习

点击昵称，观察光标是否进入输入框。

---

[上一篇 · 为日期提供机器可读值](./time.md)　 · 　[下一篇 · 启用邮箱校验](./input.md)
