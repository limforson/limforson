import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import worker from '../worker/index.js'
import { origin, adminId } from '../worker/config.js'
import { changes, parse, validate, pathFor } from '../worker/content.js'

// 使用真实课程目录和内存数据库；所有远端请求均由测试替身处理。
const folders=['docs/learn/html','docs/learn/css','docs/learn/javascript','docs/posts']
const files=folders.flatMap((folder,i)=>readdirSync(folder).filter(name=>name.endsWith('.md')).map(name=>{
  const id=folder+'/'+name
  const text=readFileSync(id,'utf8')
  const {meta,value}=parse(text,['html','css','javascript','笔记'][i])
  return {id,meta,live:value,text}
}))

test('课程与笔记发布后均能重新读取，保留原正文',()=>{
  for (const row of files) {
    const live=validate(row.live,true)
    const diff=changes(structuredClone(files),row.id,live)
    const updated=diff.additions.find(item=>item.path===row.id)
    assert.deepEqual(parse(updated.text,live.module).value,row.live,row.id)
  }
})

test('下线课程更新所有相邻链接和总课次，不影响别科',()=>{
  const diff=changes(structuredClone(files),'docs/learn/html/main.md',null)
  assert.equal(diff.additions.length,19)
  for (const item of diff.additions) {
    assert.ok(item.path.startsWith('docs/learn/html/'))
    assert.ok(!item.text.includes('./main.md)'))
    assert.match(item.text,/\/ 19\n/)
  }
})

test('拒绝目录穿越、文章模板和无效分类',()=>{
  assert.throws(()=>pathFor('docs/posts/../index.md','笔记'))
  assert.throws(()=>validate({...files[0].live,body:'<script setup>alert(1)</script>'},true))
  assert.throws(()=>validate({...files[0].live,module:'tests'},true))
})

// 最小 D1 接口适配，保留真实 SQL、绑定参数和变更行数。
function database() {
  const db=new DatabaseSync(':memory:')
  db.exec(readFileSync('studio/migrations/0001_library.sql','utf8'))
  return {
    prepare(sql) {
      const stmt=db.prepare(sql)
      let params=[]
      return {
        bind(...values){ params=values;return this },
        run(){return {meta:stmt.run(...params)}},
        first(){return stmt.get(...params)},
        all(){return {results:stmt.all(...params)}}
      }
    },
    batch(statements){return statements.map(stmt=>stmt.run())}
  }
}

test('未授权隔离、账号校验、私有草稿、发布、回收、恢复和注销',async t=>{
  const env={DB:database(),CLIENT_ID:'test',CLIENT_SECRET:'test'}
  let account=0
  let head='v1'
  const memory=new Map(files.map(row=>[row.id,row.text]))
  const reply=Response.json.bind(Response)
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    // Node 默认支持 error，但部署的 Workers 兼容日期只允许手动拒绝跳转。
    assert.equal(options.redirect, 'manual')
    if(url.endsWith('access_token'))return reply({access_token:'fake'})
    if(url.endsWith('/user'))return reply({id:account})
    assert.ok(url.endsWith('/graphql'))
    const {variables}=JSON.parse(options.body)
    if(variables){
      const {fileChanges,expectedHeadOid}=variables.input
      assert.equal(expectedHeadOid,head)
      for(const file of fileChanges.additions) memory.set(file.path,Buffer.from(file.contents,'base64').toString())
      for(const file of fileChanges.deletions)memory.delete(file.path)
      head=crypto.randomUUID()
      return reply({data:{createCommitOnBranch:{commit:{oid:head}}}})
    }
    const repo={ref:{target:{oid:head}}}
    folders.forEach((folder,i)=>{
      repo['dir'+i]={entries:[...memory].filter(([id])=>id.startsWith(folder+'/')).map(([id,text])=>({name:id.split('/').pop(),object:{text}}))}
    })
    return reply({data:{repository:repo}})
  })
  let cookie=''
  const call=(path,body,from=origin)=>worker.fetch(new Request(origin+path,{method:body?'POST':'GET',headers:{cookie,origin:from,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined}),env)
  const list=async()=> (await call('/api/library')).json()
  const send=async payload=>call('/api/library',{head,...payload})
  assert.equal((await call('/api/library')).status,401)
  assert.equal((await call('/assets/main.js')).status,401)
  assert.equal((await call('/callback?state=bad&code=no')).status,403)
  const auth=await call('/login')
  const state=new URL(auth.headers.get('location')).searchParams.get('state')
  cookie=auth.headers.get('set-cookie').split(';')[0]
  const callback='/callback?state='+state+'&code=test'
  assert.equal((await call(callback)).status,403)
  account=adminId
  const logged=await call(callback)
  cookie=logged.headers.getSetCookie().find(v=>v.startsWith('__Host-session=')).split(';')[0]
  assert.equal((await list()).rows.length,files.length)
  assert.equal((await call('/api/library',{},'https://other.invalid')).status,403)
  const id=crypto.randomUUID()
  const value={...files.at(-1).live,title:'测试笔记',featured:true}
  assert.equal((await send({id,value,action:'draft'})).status,200)
  assert.equal(memory.size,files.length)
  assert.equal((await send({id,value,action:'draft'})).status,409)
  const {revision}=(await list()).rows.find(r=>r.id===id)
  assert.equal((await send({id,value,revision,action:'publish'})).status,200)
  const path='docs/posts/'+id+'.md'
  assert.ok(memory.has(path))
  assert.equal((await list()).rows.filter(row=>row.live?.featured).length,1)
  assert.equal((await send({id:path,action:'trash'})).status,400)
  assert.equal((await send({id:path,action:'trash',confirm:true})).status,200)
  assert.ok(!memory.has(path))
  const trash=(await list()).rows.find(r=>r.deleted)
  assert.equal((await send({id:path,action:'restore',revision:trash.revision})).status,200)
  assert.ok(!memory.has(path))
  assert.equal((await list()).rows.find(r=>r.id===path).draft.title,value.title)
  assert.equal((await call('/logout',{})).status,204)
  assert.equal((await call('/api/library')).status,401)
})
