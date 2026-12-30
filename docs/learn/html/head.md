---
sidebar: false
prev: false
next: false
order: 2
stage: "基础"
category: "结构"
keyword: "<meta>"
title: "让手机按设备宽度排版"
description: "移动浏览器可能用较宽的虚拟视口显示桌面站。viewport 把布局宽度设为设备的 CSS 像素宽度，媒体查询才会按预期触发。"
---

# 让手机按设备宽度排版

[HTML 学习路线](/html.md#roadmap) / 基础 · 02 / 20

`<meta>` · 结构

移动浏览器可能用较宽的虚拟视口显示桌面站。viewport 把布局宽度设为设备的 CSS 像素宽度，媒体查询才会按预期触发。

## 示例

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

::: warning 常见错误
限制最大缩放会妨碍低视力用户阅读。
:::

## 动手练习

放进 head，在手机模拟器比较添加前后的 innerWidth。

---

[上一篇 · 声明标准模式](./document.md)　 · 　[下一篇 · 标记页面主体](./main.md)
