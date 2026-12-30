<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as posts } from './posts.data'

// 精选固定在刊头，下方时间索引始终保留全部笔记入口。
const feature = posts.find(post => post.featured) ?? posts[0]
// 标签和月份从真实发布日期生成，组合筛选仅影响归档。
const tags = ['全部', ...new Set(posts.map(post => post.tag))]
const months = [...new Set(posts.map(post => post.date.slice(0, 7)))]
const tag = ref('全部')
const month = ref('')
const keyword = ref('')
// 搜索同时覆盖标题、简介与分类。
const visible = computed(() => posts.filter(post =>
  (tag.value === '全部' || tag.value === post.tag) && post.date.startsWith(month.value) &&
  [post.title, post.description, post.tag].join(' ').toLowerCase().includes(keyword.value.trim().toLowerCase())
))

// 无匹配内容时一键恢复时间索引。
function reset() {
  keyword.value = ''
  month.value = ''
  tag.value = '全部'
}
</script>

<template>
  <div class="journal">
    <header><h1>开发笔记</h1><small>FIELD NOTES &nbsp; / &nbsp; LIMFORSON</small></header>
    <a v-if="feature" class="cover-story" :href="withBase(feature.url)">
      <div>
        <small>本期精选　/　{{ feature.tag }}　·　{{ feature.date }}</small>
        <h2>{{ feature.title }}</h2>
        <p>{{ feature.description }}</p>
        <strong>阅读全文 ↗</strong>
      </div>
      <div class="specimen" aria-hidden="true"><span>{{ feature.tag === 'CSS' ? '字' : feature.tag }}</span><i>Aa</i></div>
    </a>
    <section>
      <h2>时间归档 <small> / {{ visible.length }} 篇</small></h2>
      <div class="choices">
        <button v-for="item in tags" :key="item" :aria-pressed="item === tag" @click="tag = item">{{ item }}</button>
        <select v-model="month" aria-label="归档月份">
          <option value="">全部月份</option>
          <option v-for="date in months" :key="date">{{ date }}</option>
        </select>
        <input v-model="keyword" type="search" placeholder="搜索笔记…" aria-label="搜索笔记">
      </div>
      <a v-for="post in visible" :key="post.url" class="issue" :href="withBase(post.url)">
        <time>{{ post.date }}</time><small>{{ post.tag }}</small><strong>{{ post.title }}</strong><span>↗</span>
      </a>
      <button v-if="!visible.length" @click="reset">没有找到笔记，清除筛选 ↺</button>
    </section>
  </div>
</template>
