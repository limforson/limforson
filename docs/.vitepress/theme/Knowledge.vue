<script setup lang="ts">
import { computed, ref } from 'vue'
import { subjects, type Topic } from './subjects'
import { withBase } from 'vitepress'
import { data as lessons } from './lessons.data'
import Playground from './Playground.vue'

// 当前学科由各自的 Markdown 入口指定。
const props = defineProps<{ topic: Topic }>()
// 页面内容与分类始终来自同一组知识条目。
const subject = computed(() => subjects[props.topic])
const entries = computed(() => lessons.filter(item => item.topic === props.topic))
// 按学习顺序显示每个阶段的课次，独立于下方速查筛选。
const stages = computed(() => ['基础', '进阶', '实践'].map(name => ({
  name, items: entries.value.filter(item => item.stage === name)
})))
const groups = computed(() => ['全部', ...new Set(entries.value.map(row => row.category))])
// 搜索和分类交叉筛选，切换分类时保留输入。
const query = ref('')
const group = ref('全部')
const results = computed(() => entries.value.filter(row =>
  (group.value === '全部' || group.value === row.category) &&
  [row.title, row.category, row.keyword, row.description, row.code].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())
))

// 点击空结果提示中的按钮时同时恢复两项条件。
function resetFilters() {
  query.value = ''
  group.value = '全部'
}
</script>

<template>
  <div class="knowledge" :class="topic">
    <div class="lead">
      <header>
        <small>{{ subject.label }}</small>
        <h1>{{ subject.title }}<span>_</span></h1>
        <p>{{ subject.intro }}</p>
      </header>
      <Playground :key="topic" :topic="topic" />
    </div>
    <section id="roadmap">
      <h2>学习路线 <small> / {{ entries.length }} 课</small></h2>
      <div class="stages">
        <section v-for="stage in stages" :key="stage.name">
          <h3>{{ stage.name }}</h3>
          <a v-for="lesson in stage.items" :key="lesson.url" :href="withBase(lesson.url)">
            <small>{{ String(lesson.order).padStart(2, '0') }}</small>{{ lesson.title }}
          </a>
        </section>
      </div>
    </section>
    <section>
      <div class="lookup">
        <h2>{{ topic === 'html' ? '标签图鉴' : topic === 'css' ? '属性速查' : 'API 速查' }}</h2>
        <input v-model="query" type="search" :placeholder="'搜索 ' + subject.title + ' 知识点或示例'" aria-label="搜索当前知识库">
      </div>
      <div class="choices">
        <button v-for="item in groups" :key="item" :aria-pressed="group === item" @click="group = item">{{ item }}</button>
        <small aria-live="polite">{{ results.length }} 条</small>
      </div>
      <div class="entries">
        <article v-for="item in results" :key="item.url">
          <small>{{ item.category }}</small>
          <h3><a :href="withBase(item.url)">{{ item.keyword }} ↗</a></h3>
          <p>{{ item.description }}</p>
          <code v-if="item.highlighted" class="sample" tabindex="0" v-html="item.highlighted"></code>
          <code v-else>{{ item.code }}</code>
        </article>
      </div>
      <button v-if="!results.length" class="reset" @click="resetFilters">没有匹配项，清除筛选 ↺</button>
    </section>
  </div>
</template>
