---
sidebar: false
prev: false
next: false
order: 20
stage: "实践"
category: "交互"
keyword: "<dialog>"
title: "制作模态确认框"
description: "showModal 将对话框放到顶层并使背景不可交互。内部表单用 dialog 方法关闭窗口，按钮值可从 returnValue 读取。"
---

# 制作模态确认框

[HTML 学习路线](/html.md#roadmap) / 实践 · 20 / 20

`<dialog>` · 交互

showModal 将对话框放到顶层并使背景不可交互。内部表单用 dialog 方法关闭窗口，按钮值可从 returnValue 读取。

## 示例

```html
<button id="show">查看</button>
<dialog id="box"><form method="dialog"><button value="ok">知道了</button></form></dialog>
<script>document.querySelector('#show').onclick = () => document.querySelector('#box').showModal()</script>
```

::: warning 常见错误
仅设置 open 只会显示非模态对话框。
:::

## 动手练习

比较按 Escape 与点击确认按钮后的焦点。

---

[上一篇 · 制作站内搜索表单](./form.md)　 · 　[完成 · 返回学习路线](/html.md#roadmap)
