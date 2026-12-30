---
sidebar: false
prev: false
next: false
order: 14
stage: "进阶"
category: "交互"
keyword: "<details>"
title: "制作折叠提示"
description: "summary 提供可点击的摘要，其余内容随 open 状态显示或隐藏，不需要自己监听点击。"
---

# 制作折叠提示

[HTML 学习路线](/html.md#roadmap) / 进阶 · 14 / 20

`<details>` · 交互

summary 提供可点击的摘要，其余内容随 open 状态显示或隐藏，不需要自己监听点击。

## 示例

```html
<details><summary>查看提示</summary>先确定主轴方向。</details>
```

::: warning 常见错误
open 是布尔属性，写成 false 字符串仍会展开。
:::

## 动手练习

添加 open，再用空格键切换展开状态。

---

[上一篇 · 区分操作和提交](./button.md)　 · 　[下一篇 · 制作多组导航](./nav.md)
