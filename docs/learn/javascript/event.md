---
sidebar: false
prev: false
next: false
order: 17
stage: "实践"
category: "交互"
keyword: "addEventListener()"
title: "响应按钮点击"
description: "在页面已有按钮后绑定监听器。currentTarget 指向绑定监听器的元素，即使点击的是内部图标也能更新正确的按钮。"
---

# 响应按钮点击

[JavaScript 学习路线](/javascript.md#roadmap) / 实践 · 17 / 20

`addEventListener()` · 交互

在页面已有按钮后绑定监听器。currentTarget 指向绑定监听器的元素，即使点击的是内部图标也能更新正确的按钮。

## 示例

```javascript
const button = document.createElement('button')
button.textContent = '收藏'
document.body.append(button)
button.addEventListener('click', e => { e.currentTarget.textContent = '已收藏' })
```

::: warning 常见错误
重复注册新的匿名回调会触发多次，解绑需要同一个函数引用。
:::

## 动手练习

增加 once 选项并记录实际执行次数。

---

[上一篇 · 保存独立的计数状态](./closure.md)　 · 　[下一篇 · 恢复本地偏好](./json.md)
