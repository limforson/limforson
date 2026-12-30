import { github } from './auth.js'
import { repository } from './config.js'

// 仅在这些目录内维护 Markdown，客户端不能传递提交路径。
const folders = { html:'docs/learn/html', css:'docs/learn/css', javascript:'docs/learn/javascript', 笔记:'docs/posts' }
const stages = ['基础','进阶','实践']
const labels = { html:'HTML', css:'CSS', javascript:'JavaScript' }
const date = () => new Date(Date.now()+28800000).toISOString().slice(0,10)

// 现有站点使用单行元数据。遇到多行或未知格式停止修改，避免丢失字段。
export function parse(text, module) {
  const match = text.match(/^---\n([\s\S]+?)\n---\n+#[^\n]*\n+/)
  if (!match) throw Error('文章格式异常')
  const meta = Object.fromEntries(match[1].split('\n').map(line => {
    const pair = line.match(/^(\w+): (.+)$/)
    if (!pair) throw Error('文章元数据格式异常')
    const value = pair[2]
    return [pair[1], /^(?:"|true$|false$|\d+$)/.test(value) ? JSON.parse(value) : value]
  }))
  let body = text.slice(match[0].length).trimEnd()
  if (module !== '笔记') {
    const parts = body.match(/^\[.*学习路线.*\n\n`.*\n\n([\s\S]*)\n\n---\n\n\[.*$/)
    if (!parts) throw Error('课程格式异常')
    body = parts[1]
  }
  return {meta, value:{ module, title:meta.title, category:meta.category ?? meta.topic, stage:meta.stage ?? '基础',
    keyword:meta.keyword ?? '', order:meta.order ?? 1, description:meta.description ?? '', body, featured:!!meta.featured }}
}

// 只保留可编辑字段。阻止自定义 Vue 模板、脚本及构建期文件引入进入正文。
export function validate(input, publish) {
  const { module,title,category,stage,order,description,body,keyword,featured } = input
  if (!Object.hasOwn(folders,module) || !stages.includes(stage) || !Number.isSafeInteger(order) || order < 1 ||
      typeof featured !== 'boolean' || typeof body !== 'string' || body.length>100000 ||
      [title,category,description,keyword].some(v=>typeof v!=='string'||/[\r\n]/.test(v)||v.length>500) ||
      !title.trim() || /[<>\[\]`{}]/.test(title) || /[<>\[\]`{}]/.test(category) || /[`]/.test(keyword)) throw Error('请检查标题、分类、课次与正文长度')
  if (publish) {
    if (!body.trim() || !category.trim() || (module!=='笔记' && !keyword.trim())) throw Error('请补全正文、分类和课程关键词')
    const prose = body.replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm,'').replace(/`[^`\n]*`/g,'')
    if (/<[!/?a-z]|{{|^\s*<<<|^\s*:::\s*raw/im.test(prose) || body.includes('<!--@include:')) throw Error('请将 HTML 示例放入代码块，正文只支持 Markdown')
  }
  return {module,title,category,stage,order,description,body,keyword,featured:module==='笔记' && featured}
}

// 一次读取同一个仓库版本中的课程目录、笔记与文件内容。
export async function snapshot(token) {
  const fields = Object.values(folders).map((folder,i)=>`dir${i}: object(expression:"main:${folder}") { ... on Tree { entries { name object { ... on Blob { text isTruncated } } } } }`).join('\n')
  const result = await github(token,'/graphql',{query:`query {repository(owner:"limforson",name:"limforson") { ref(qualifiedName:"refs/heads/main"){target{oid}} ${fields} }}`})
  const repo = result.data?.repository
  if (result.errors || !repo?.ref) throw Error('请检查 GitHub App 是否已安装到 limforson/limforson')
  const files = []
  Object.entries(folders).forEach(([module,folder],i)=>{
    for (const {name,object} of repo['dir'+i]?.entries ?? []) {
      if (!/^[a-z0-9_-]+\.md$/i.test(name)) continue
      if (!object?.text || object.isTruncated) throw Error('无法读取完整文章')
      const {value,meta} = parse(object.text,module)
      files.push({id:folder+'/'+name,live:value,meta})
    }
  })
  return {head:repo.ref.target.oid,files}
}

// 生成课程序号、关键词和双向链接。每次重排只提交实际受影响的文件。
function markdown(row,route) {
  const v = row.live
  const meta = {...row.meta,title:v.title,description:v.description}
  let body = v.body.trim()
  if (v.module === '笔记') {
    Object.assign(meta,{topic:v.category,featured:v.featured,published:meta.published ?? date()})
  } else {
    Object.assign(meta,{sidebar:false,prev:false,next:false,order:v.order,stage:v.stage,category:v.category,keyword:v.keyword})
    const root = '/'+v.module+'.md#roadmap'
    // 上一篇和下一篇取自同一条最新路线。
    const link = (item,label,end) => item ? '['+label+' · '+item.live.title+'](./'+item.id.split('/').pop()+')' : '['+end+' · 返回学习路线]('+root+')'
    const index = v.order-1
    const heading = '['+labels[v.module]+' 学习路线]('+root+') / '+v.stage+' · '+String(v.order).padStart(2,'0')+' / '+route.length
    body = heading+'\n\n`'+v.keyword+'` · '+v.category+'\n\n'+body+'\n\n---\n\n'+link(route[index-1],'上一篇','起点')+'　 · 　'+link(route[index+1],'下一篇','完成')
  }
  const fields = Object.entries(meta).map(([key,value])=>key+': '+JSON.stringify(value)).join('\n')
  return '---\n'+fields+'\n---\n\n# '+v.title+'\n\n'+body+'\n'
}

// 文件变更仅从可信目录、已有记录或新建 UUID 推导。删除不涉及草稿内容。
export function changes(files,id,value) {
  const old = files.find(row=>row.id===id)
  const module = old?.live.module ?? value.module
  const target = value ? {id,live:value,meta:old?.meta} : null
  const route = files.filter(row=>row.live.module===module && row.id!==id)
  const updates = []
  if (module === '笔记') {
    if (target) updates.push(target)
    if (value?.featured) for (const row of route) {
      if (row.live.featured) updates.push({...row,live:{...row.live,featured:false}})
    }
  } else {
    route.sort((a,b)=>a.live.order-b.live.order)
    if (target) route.splice(value.order-1,0,target)
    route.sort((a,b)=>stages.indexOf(a.live.stage)-stages.indexOf(b.live.stage))
    const before = files.filter(row=>row.live.module===module).sort((a,b)=>a.live.order-b.live.order)
    route.forEach((row,i)=>{
      if (row===target || before.length!==route.length || row.live.order!==i+1 ||
          before[i-1]?.id!==route[i-1]?.id || before[i+1]?.id!==route[i+1]?.id ||
          (old && (route[i-1]===target || route[i+1]===target))) updates.push(row)
      row.live.order=i+1
    })
  }
  return {additions:updates.map(row=>({path:row.id,text:markdown(row,route)})),deletions:target?[]:[{path:id}]}
}

// 严格验证新记录名和恢复记录的原始路径。
export function pathFor(id,module) {
  if (/^[0-9a-f-]{36}$/.test(id)) return folders[module]+'/'+id+'.md'
  if (!id.startsWith(folders[module]+'/') || !/^[a-z0-9_-]+\.md$/i.test(id.slice(folders[module].length+1))) throw Error('无效文章路径')
  return id
}

// 使用预期 HEAD 原子提交，远端已变化时拒绝覆盖。
export async function commit(token,head,diff) {
  const additions = diff.additions.map(({path,text})=>{
    let raw=''
    for (const byte of new TextEncoder().encode(text)) raw+=String.fromCharCode(byte)
    return {path,contents:btoa(raw)}
  })
  const input = {branch:{repositoryNameWithOwner:repository,branchName:'main'},expectedHeadOid:head,
    message:{headline:diff.deletions.length?'docs: unpublish article':'docs: publish article'},
    fileChanges:{additions,deletions:diff.deletions}}
  const result = await github(token,'/graphql',{query:'mutation($input:CreateCommitOnBranchInput!){createCommitOnBranch(input:$input){commit{oid}}}',variables:{input}})
  const oid=result.data?.createCommitOnBranch?.commit?.oid
  if (!oid) throw Error('提交失败，请检查写入权限和仓库版本')
  return oid
}
