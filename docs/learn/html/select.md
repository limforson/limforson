---
sidebar: false
prev: false
next: false
order: 18
stage: "实践"
category: "表单"
keyword: "<select>"
title: "提交稳定的选项值"
description: "选项文字面向读者，value 面向程序。翻译页面时可以只改显示文字，保持提交值稳定。"
---

# 提交稳定的选项值

[HTML 学习路线](/html.md#roadmap) / 实践 · 18 / 20

`<select>` · 表单

选项文字面向读者，value 面向程序。翻译页面时可以只改显示文字，保持提交值稳定。

## 示例

```html
<label>地区<select name="area">
<option value="east">华东</option><option value="south">华南</option>
</select></label>
```

::: warning 常见错误
省略 value 会让显示文字成为提交值。
:::

## 动手练习

把文字翻译成英文，检查选中值仍为 east 或 south。

---

[上一篇 · 建立数据表头关联](./table.md)　 · 　[下一篇 · 制作站内搜索表单](./form.md)
