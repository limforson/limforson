---
sidebar: false
prev: false
next: false
order: 17
stage: "实践"
category: "结构"
keyword: "<table>"
title: "建立数据表头关联"
description: "caption 说明表格主题，scope 明确表头作用于哪一列或哪一行，便于逐格阅读。"
---

# 建立数据表头关联

[HTML 学习路线](/html.md#roadmap) / 实践 · 17 / 20

`<table>` · 结构

caption 说明表格主题，scope 明确表头作用于哪一列或哪一行，便于逐格阅读。

## 示例

```html
<table><caption>成绩</caption>
<tr><th scope="col">姓名</th><th scope="col">分数</th></tr>
<tr><th scope="row">小林</th><td>90</td></tr></table>
```

::: warning 常见错误
用加粗的 td 模拟表头会丢失关系。
:::

## 动手练习

新增一位同学，并给分数增加单位说明。

---

[上一篇 · 按屏幕选择构图](./picture.md)　 · 　[下一篇 · 提交稳定的选项值](./select.md)
