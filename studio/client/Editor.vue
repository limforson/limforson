<script setup lang="ts">
import { computed, ref } from 'vue'
import MarkdownIt from 'markdown-it'
import { names, stages, type Article } from './library'

// 表单副本由上层传入，草稿和发布走不同的保存分支。
const props = defineProps<{ initial: Article }>()
const emit = defineEmits<{ save: [value: Article, publish: boolean], close: [] }>()
const form = ref({ ...props.initial })
const preview = ref(false)
const error = ref('')
const isNote = computed(() => form.value.module === '笔记')
// 仅渲染 Markdown；关闭原始 HTML，图片只显示替代文字，避免外部加载。
const parser = new MarkdownIt({ html: false })
parser.disable('image')
const rendered = computed(() => parser.render(form.value.body.replace(/^::: warning (.*)\n(.*)\n:::/gm, '> **$1**\n> $2')))

// 保存草稿允许未完成的内容，发布前检查必填字段。
function submit(publish: boolean) {
  const value = { ...form.value, title: form.value.title.trim(), category: form.value.category.trim() }
  if (!value.title) return error.value = '请填写标题'
  if (publish && (!value.category || !value.body.trim())) return error.value = '发布前请填写分类和正文'
  if (!isNote.value && (!Number.isInteger(value.order) || value.order < 1)) return error.value = '课次应为正整数'
  error.value = ''
  emit('save', value, publish)
}

// 保留未保存文本，除非明确选择放弃。
function close() {
  if (JSON.stringify(form.value) === JSON.stringify(props.initial) || confirm('放弃未保存的修改？')) emit('close')
}
</script>

<template>
  <div>
    <div class="bar">
      <button @click="close">← 返回列表</button>
      <strong>{{ names[form.module] }} / 编辑</strong>
      <button @click="submit(false)">保存草稿</button>
      <button class="primary" @click="submit(true)">发布</button>
    </div>
    <p role="alert" v-if="error">{{ error }}</p>
    <div class="workspace">
      <section class="sheet">
        <input class="headline" v-model="form.title" aria-label="标题" placeholder="输入文章标题">
        <div class="bar">
          <button :aria-pressed="!preview" @click="preview=false">Markdown</button>
          <button :aria-pressed="preview" @click="preview=true">预览</button>
        </div>
        <div v-if="preview" class="vp-doc" @click.prevent>
          <h1>{{ form.title }}</h1>
          <div v-html="rendered"></div>
        </div>
        <textarea v-else v-model="form.body" aria-label="正文" placeholder="用 Markdown 开始写作…"></textarea>
      </section>
      <aside class="sheet">
        <h2>文章设置</h2>
        <label>分类<input v-model="form.category" placeholder="例如：布局"></label>
        <template v-if="!isNote">
          <label>速查关键词<input v-model="form.keyword"></label>
          <label>学习阶段<select v-model="form.stage"><option v-for="s in stages" :key="s">{{ s }}</option></select></label>
          <label>全科课次<input type="number" min="1" v-model.number="form.order"></label>
          <p>发布后自动调整相邻课次，位置限定在所选阶段内。</p>
        </template>
        <template v-else>
          <label><input type="checkbox" v-model="form.featured"> 设为精选笔记</label>
          <p>发布后将替换原精选。</p>
        </template>
        <label>摘要<textarea v-model="form.description"></textarea></label>
      </aside>
    </div>
  </div>
</template>
