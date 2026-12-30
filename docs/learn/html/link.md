---
sidebar: false
prev: false
next: false
order: 5
stage: "基础"
category: "文本"
keyword: "<a>"
title: "建立可分享的链接"
description: "href 提供目标地址，片段标识符让读者直接定位章节。链接文字应能单独说明目的地。"
---

# 建立可分享的链接

[HTML 学习路线](/html.md#roadmap) / 基础 · 05 / 20

`<a>` · 文本

href 提供目标地址，片段标识符让读者直接定位章节。链接文字应能单独说明目的地。

## 示例

```html
<a href="#fonts">字体设置</a>
<h2 id="fonts">字体设置</h2>
```

::: warning 常见错误
只有点击事件而没有 href 的锚点缺少原生链接行为。
:::

## 动手练习

点击链接后复制地址并刷新，检查定位。

---

[上一篇 · 用标题组织大纲](./heading.md)　 · 　[下一篇 · 为图片预留空间](./image.md)
