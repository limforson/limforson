---
sidebar: false
prev: false
next: false
order: 16
stage: "实践"
category: "视觉"
keyword: "linear-gradient"
title: "绘制渐变封面"
description: "线性渐变是一张生成的背景图。90 度朝右，色标位置决定过渡在哪一段发生。"
---

# 绘制渐变封面

[CSS 学习路线](/css.md#roadmap) / 实践 · 16 / 20

`linear-gradient` · 视觉

线性渐变是一张生成的背景图。90 度朝右，色标位置决定过渡在哪一段发生。

## 示例

```css
.hero { background: linear-gradient(90deg, #09444b 20%, #174989 85%); }
```

::: warning 常见错误
background 简写可能清空原先的其他背景层。
:::

## 动手练习

把角度改为 180deg，观察方向变化。

---

[上一篇 · 制作玻璃导航](./glass.md)　 · 　[下一篇 · 按宽度重排内容](./responsive.md)
