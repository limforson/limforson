---
sidebar: false
prev: false
next: false
order: 6
stage: "基础"
category: "排版"
keyword: "line-height"
title: "设置可继承的行高"
description: "无单位数值作为倍率继承，后代会根据自己的字号计算行框高度。20 像素文字配 1.6 得到 32 像素行高。"
---

# 设置可继承的行高

[CSS 学习路线](/css.md#roadmap) / 基础 · 06 / 20

`line-height` · 排版

无单位数值作为倍率继承，后代会根据自己的字号计算行框高度。20 像素文字配 1.6 得到 32 像素行高。

## 示例

```css
article { font-size: 20px; line-height: 1.6; }
```

::: warning 常见错误
固定像素行高继承到大标题后可能造成重叠。
:::

## 动手练习

把段落字号改为 16px，查看计算值。

---

[上一篇 · 让正文水平居中](./margin.md)　 · 　[下一篇 · 切换为弹性布局](./display.md)
