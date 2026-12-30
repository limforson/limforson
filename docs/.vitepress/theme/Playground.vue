<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Topic } from './subjects'

// 每次只渲染当前知识页对应的演示。
defineProps<{ topic: Topic }>()

// 标签限定在安全的行内元素中，用户输入始终作为文本。
const tag = ref('mark')
const phrase = ref('Hello, Web!')
// 调整弹性布局的主轴对齐方式和间距。
const align = ref('center')
const gap = ref(12)
// 使用固定运算演示数组变化，无需执行用户代码。
const numbers = [1, 2, 3, 4, 5, 6]
const operations = {
  map: { expression: 'map(n => n * 2)', result: numbers.map(n => n * 2) },
  filter: { expression: 'filter(n => n % 2 === 0)', result: numbers.filter(n => n % 2 === 0) },
  reduce: { expression: 'reduce((sum, n) => sum + n, 0)', result: numbers.reduce((sum, n) => sum + n, 0) }
}
// 当前方法决定展示的表达式和对应结果。
const method = ref<keyof typeof operations>('filter')
const current = computed(() => operations[method.value])
</script>

<template>
  <section class="play">
    <template v-if="topic === 'html'">
      <small>标签预览 / LIVE HTML</small>
      <div class="choices">
        <button v-for="item in ['mark','strong','em','del']" :key="item" :aria-pressed="tag === item" @click="tag = item">{{ item }}</button>
      </div>
      <input v-model="phrase" aria-label="预览文字" maxlength="36">
      <code>&lt;{{ tag }}&gt;{{ phrase }}&lt;/{{ tag }}&gt;</code>
      <output><component :is="tag">{{ phrase }}</component></output>
    </template>
    <template v-else-if="topic === 'css'">
      <small>弹性布局 / FLEXBOX</small>
      <div class="choices">
        <button v-for="item in ['flex-start','center','space-between']" :key="item" :aria-pressed="align === item" @click="align = item">{{ item }}</button>
      </div>
      <label>gap · {{ gap }}px <input v-model.number="gap" type="range" min="0" max="32"></label>
      <code>display: flex; justify-content: {{ align }}; gap: {{ gap }}px;</code>
      <output :style="{ justifyContent: align, gap: gap + 'px' }"><b v-for="n in 3" :key="n">{{ n }}</b></output>
    </template>
    <template v-else>
      <small>数组变换 / ARRAY</small>
      <div class="choices">
        <button v-for="(_, name) in operations" :key="name" :aria-pressed="method === name" @click="method = name">{{ name }}</button>
      </div>
      <code>[{{ numbers.join(', ') }}].{{ current.expression }}</code>
      <output>{{ JSON.stringify(current.result) }}</output>
    </template>
  </section>
</template>
