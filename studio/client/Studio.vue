<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Editor from './Editor.vue'
import { article, compare, modules, names, type RecordItem } from './library'
import './studio.css'

// 会话由 Worker 校验，客户端不存令牌和文章副本。
const head = ref('')
const rows = ref<RecordItem[]>([])
const busy = ref(false)
const expired = ref(false)
const editing = ref<RecordItem>()
const notice = ref('')
// 模块、状态、关键字三种条件组合过滤。
const current = ref('全部')
const status = ref('全部文章')
const query = ref('')
const trash = computed(() => status.value === '回收站')
const visible = computed(() => rows.value.filter(row => {
  const value = article(row)
  return Boolean(row.deleted) === trash.value &&
    (current.value === '全部' || current.value === value.module) &&
    (status.value !== '草稿' || row.draft) &&
    (status.value !== '已发布' || row.live) &&
    [value.title, value.category, value.keyword].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())
}).sort((a,b) => compare(article(a),article(b))))

// 同源读取管理接口，保留会话过期时尚未保存的文本。
async function api(path: string, body?: object) {
  const response = await fetch(path, body ? {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  } : {})
  if (response.status === 401) expired.value = true
  if (!response.ok) {
    const message = await response.json().catch(() => ({}))
    throw Error(message.error ?? '请求未完成，请检查会话或重新加载。')
  }
  return response
}

// 每次写入成功后重新读取权威版本与更新后的路线。
async function load() {
  const result = await (await api('/api/library')).json()
  rows.value = result.rows
  head.value = result.head
}

onMounted(async () => {
  busy.value = true
  try { await load() } catch (error) { notice.value = String(error) }
  finally { busy.value = false }
})

// 注销后由服务端重新显示登录页。
async function logout() {
  try { await api('/logout', {}); location.replace('/') }
  catch (error) { notice.value = String(error) }
}

// 从长列表进入编辑器时回到标题位置。
function edit(row: RecordItem) {
  editing.value = row
  notice.value = ''
  window.scrollTo(0, 0)
}

// 创建未落盘的稿件，未指定模块时默认写笔记。
function create(module: string) {
  const order = rows.value.filter(row => !row.deleted && row.live?.module === module).length + 1
  edit({ id: crypto.randomUUID(), draft: {
    module, title: '', description: '', category: '', body: '', keyword: '', order, stage: '实践', featured: false
  } })
}

// 统一串行写入，提交快照版本，只有服务端确认后才关闭编辑器。
async function update(row: RecordItem, action: string, message: string, value?: RecordItem['live']) {
  if (busy.value) return false
  busy.value = true
  notice.value = '处理中…'
  try {
    await api('/api/library', { head: head.value, id: row.id, revision: row.revision, action, value, confirm: action === 'trash' })
    editing.value = undefined
    notice.value = message
    window.scrollTo(0, 0)
    try { await load() }
    catch { notice.value += '。列表加载失败，请刷新查看最新状态。' }
    return true
  } catch (error) { notice.value = String(error); return false }
  finally { busy.value = false }
}

// 发布触发 GitHub Pages 构建，提交成功与部署完成分别展示。
async function save(value: ReturnType<typeof article>, publish: boolean) {
  if (publish && !confirm('将「' + value.title + '」提交到公开仓库 main 并触发博客部署？')) return
  if (await update(editing.value!, publish ? 'publish' : 'draft', publish ? '已提交，等待 Pages 部署' : '已保存至私有草稿', value)) {
    query.value = ''
    status.value = publish ? '已发布' : '草稿'
    current.value = value.module
  }
}

// 恢复操作不会自动公开回收的内容。
async function recycle(row: RecordItem) {
  if (row.deleted) {
    if (await update(row, 'restore', '已恢复为草稿')) status.value = '草稿'
    return
  }
  const warning = row.live ? '此操作将从公开博客下线并触发部署，恢复后需重新发布。' : '可从回收站恢复。'
  if (confirm('将「' + article(row).title + '」移入回收站？' + warning)) {
    await update(row, 'trash', row.live ? '下线已提交，等待 Pages 部署' : '已移入回收站')
  }
}
</script>

<template>
  <main class="studio">
    <div class="bar identity">
      <small>lf_　/　STUDIO</small>
      <a href="https://limforson.github.io/limforson/">查看博客 ↗</a>
      <a href="https://github.com/limforson/limforson/actions" target="_blank" rel="noopener">部署记录 ↗</a>
      <button v-if="!editing" @click="logout">limforson · 退出登录</button>
    </div>
    <p role="status" v-if="notice">{{ notice }}</p>
    <a v-if="expired" href="/login" target="_blank" rel="noopener">重新登录，完成后可返回本页继续保存</a>
    <fieldset :disabled="busy">
      <Editor v-if="editing" :initial="article(editing)" @close="editing=undefined" @save="save" />
      <template v-else-if="head">
        <div class="bar">
          <h1>内容管理</h1>
          <details v-if="!trash" class="new">
            <summary class="primary">＋ 新建文章</summary>
            <div class="sheet">
              <button v-for="id in modules" :key="id" @click="create(id)">{{ names[id] }}</button>
            </div>
          </details>
        </div>
        <div class="bar tabs">
          <button v-for="id in ['全部', ...modules]" :key="id" :aria-pressed="current===id" @click="current=id">{{ names[id] ?? id }}</button>
        </div>
        <section class="sheet">
          <div class="bar">
            <button v-for="state in ['全部文章','已发布','草稿','回收站']" :key="state" :aria-pressed="state===status" @click="status=state">{{ state }}</button>
            <small>{{ visible.length }} 篇</small>
            <input type="search" v-model="query" placeholder="搜索标题、分类、关键词" aria-label="搜索文章">
          </div>
          <div v-for="row in visible" :key="row.id" class="line-item">
            <small>{{ names[article(row).module] }}</small>
            <div>
              <strong>{{ article(row).title }}</strong>
              <p>{{ article(row).category }} <template v-if="article(row).module!=='笔记'"> · {{ article(row).stage }} / 第 {{ article(row).order }} 课</template></p>
            </div>
            <span>{{ row.deleted ? '已回收' : row.draft ? (row.live ? '已发布 · 有草稿' : '草稿') : '已发布' }}{{ row.live?.featured ? ' · 精选' : '' }}</span>
            <div v-if="!trash">
              <button @click="edit(row)">编辑</button>
              <button @click="recycle(row)">移入回收站</button>
            </div>
            <button v-else @click="recycle(row)">恢复</button>
          </div>
          <p v-if="!visible.length">当前没有符合条件的文章</p>
        </section>
      </template>
    </fieldset>
  </main>
</template>
