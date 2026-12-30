---
layout: page
sidebar: false
title: 前端开发与笔记
---

<script setup>
import { withBase } from 'vitepress'
import { data as posts } from './.vitepress/theme/posts.data'

// 精选下线时回退到最新笔记，避免首页保留失效链接。
const featured = posts.find(item => item.featured) ?? posts[0]
</script>

<div class="notebook">
  <header>
    <small>~/ FRONTEND DEVELOPER</small>
    <h1>limforson<i>_</i></h1>
  <p>我是一名前端开发者，用 Vue 和 TypeScript 做界面，也写工具精简中文字库、整理 AI 资讯。</p>
  <p lang="en">I build web interfaces and small tools. These are my notes on Chinese typography and curating AI news.</p>
    <a class="explore" href="#learn">探索知识库 ↓</a>
  </header>
  <section class="paths" id="learn">
    <h2>前端三剑客 <small>FUNDAMENTALS</small></h2>
    <div class="tracks">
      <a class="html" href="./html.html"><small>01 / STRUCTURE</small><b>&lt;/&gt;</b><strong>HTML</strong>语义结构与标签预览</a>
      <a class="css" href="./css.html"><small>02 / STYLE</small><b>{ }</b><strong>CSS</strong>视觉样式与弹性布局</a>
      <a class="javascript" href="./javascript.html"><small>03 / LOGIC</small><b>JS</b><strong>JavaScript</strong>数据处理与数组变换</a>
    </div>
  </section>
  <section id="notes">
  <h2>精选笔记 <small>EDITOR’S PICK</small></h2>
  <a v-if="featured" :href="withBase(featured.url)"><small>{{ featured.tag }}</small><strong>{{ featured.title }}</strong><span>↗</span></a>
  <a href="./notes.html"><small>ARCHIVE</small><strong>浏览全部笔记</strong><span>→</span></a>
  </section>
  <section>
  <h2>开源项目 <small>PROJECTS</small></h2>
  <a href="https://github.com/limforson/minifyFont"><small>字体工具</small><strong>minifyFont</strong><span>↗</span></a>
  <a href="https://github.com/limforson/ai-tech-daily"><small>科技日报</small><strong>ai-tech-daily</strong><span>↗</span></a>
  </section>
</div>
