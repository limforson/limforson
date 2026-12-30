import { login, callback, session, logout } from './auth.js'
import { origin } from './config.js'
import { changes, commit, pathFor, snapshot, validate } from './content.js'

// 登录页不加载后台脚本或任何私有数据。
const gate = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>管理员登录 · limforson</title><style>
body{margin:0;display:grid;place-items:center;min-height:100svh;background:radial-gradient(ellipse at top left,#105151,transparent 65%),#061620;color:#e5fcff;font:16px/1.7 sans-serif}
main{padding:44px 32px;background:#ffffff08;border:1px solid #ffffff30;border-radius:24px;text-align:center}
small{font:bold 15px monospace;color:#6cebc7}a{display:block;color:#9bdfed}
a:first-of-type{background:#69edce;color:#09232d;font-weight:bold;padding:12px 60px;border-radius:12px;text-decoration:none;margin:30px 0}
</style><main><small>lf_　/　STUDIO</small><h1>内容后台</h1><p>仅限管理员 limforson</p><a href="/login">使用 GitHub 登录 →</a><a href="https://limforson.github.io/limforson/">返回博客</a></main></html>`

// 合并 GitHub 公开版本与 D1 私有副本。若上次下线提交失败，仓库仍存在时显示为草稿。
async function library(db,token) {
  const {head,files}=await snapshot(token)
  const rows=new Map(files.map(({id,live})=>[id,{id,live}]))
  const {results}=await db.prepare('SELECT * FROM library').all()
  for (const item of results) {
    const row=rows.get(item.id) ?? {id:item.id}
    row.draft=JSON.parse(item.body)
    row.revision=item.revision
    row.deleted=!!item.deleted && !row.live
    rows.set(item.id,row)
  }
  return {head,files,rows}
}

// 文章版本只存入私有数据库，回收站记录保留原 ID，恢复后需手动重新发布。
async function store(db,id,value,deleted) {
  await db.prepare('INSERT OR REPLACE INTO library VALUES(?,?,?,?)').bind(id,JSON.stringify(value),Number(deleted),crypto.randomUUID()).run()
}

// 写入前重新获取仓库版本并核对草稿版本，避免旧标签页覆盖新内容。
export async function modify(db,token,request) {
  const {id,action,revision,head}=request
  const state=await library(db,token)
  const row=state.rows.get(id)
  if (head!==state.head || row?.revision!==revision) return Response.json({error:'文章已变化，请备份当前编辑内容并刷新。'},{status:409})
  const old=row?.draft ?? row?.live
  if (action==='restore' && row?.deleted) {
    await store(db,id,row.draft,false)
  } else if (action==='trash' && old && !row.deleted) {
    if (row.live && request.confirm!==true) return new Response(null,{status:400})
    // 先保留可恢复副本；GitHub 未提交成功时，公开文章仍从仓库读取。
    await store(db,id,old,true)
    if (row.live) await commit(token,head,changes(state.files,id,null))
  } else if (['draft','publish'].includes(action) && !row?.deleted) {
    const value=validate(request.value,action==='publish')
    if ((!row && !/^[0-9a-f-]{36}$/.test(id)) || (old && value.module!==old.module)) throw Error('文章标识不匹配')
    const path=pathFor(id,value.module)
    if (path!==id && state.rows.has(path)) throw Error('编号冲突')
    if (action==='draft') await store(db,id,value,false)
    else {
      const diff=changes(state.files,path,value)
      await commit(token,head,diff)
      if (row?.draft) await db.prepare('DELETE FROM library WHERE id=?').bind(id).run()
    }
  } else return new Response(null,{status:400})
  return Response.json({ok:true})
}

// 只有同源 JSON 请求可以写入，所有资源均经过服务端会话检查。
async function handle(req,env) {
  const url=new URL(req.url)
  const path=url.pathname
  if (url.origin!==origin) return new Response('无效域名',{status:403})
  if (req.method!=='GET' && (req.method!=='POST' || req.headers.get('Origin')!==origin || req.headers.get('Content-Type')!=='application/json')) return new Response(null,{status:403})
  if (path==='/login' || path==='/callback') {
    if (!env.CLIENT_ID || !env.CLIENT_SECRET) return new Response('GitHub 应用尚未完成配置。',{status:503})
    return path==='/login' ? login(env) : callback(req,env)
  }
  const auth=await session(req,env.DB)
  if (!auth) return path==='/' ? new Response(gate,{headers:{'Content-Type':'text/html;charset=utf-8'}}) : new Response(null,{status:401})
  if (path==='/logout' && req.method==='POST') return logout(env.DB,auth.id)
  if (path!=='/api/library') return env.ASSETS.fetch(req)
  if (req.method==='GET') {
    const {head,rows}=await library(env.DB,auth.token)
    return Response.json({head,rows:[...rows.values()]})
  }
  const payload=await req.text()
  if (payload.length>150000) return new Response(null,{status:413})
  const owner=crypto.randomUUID()
  const lock=await env.DB.prepare('INSERT INTO locks VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET owner=excluded.owner,expires=excluded.expires WHERE locks.expires<?').bind(owner,Date.now()+90000,Date.now()).run()
  if (!lock.meta.changes) return Response.json({error:'正在处理另一项操作，请稍后重试。'},{status:409})
  try { return await modify(env.DB,auth.token,JSON.parse(payload)) }
  finally { await env.DB.prepare('DELETE FROM locks WHERE owner=?').bind(owner).run() }
}

export default {
  // 对登录、静态资源和数据均禁用公共缓存与跨站嵌入。
  async fetch(req,env) {
    let res
    try { res=await handle(req,env) }
    catch (error) {
      const details=/^(GitHub |请检查|请补全|请将|提交失败|文章格式|课程格式)/.test(error.message) ? error.message : '操作未完成，请重新加载检查当前状态。'
      // 回调出错时只展示安全提示，不返回授权码、令牌或数据库异常。
      if (new URL(req.url).pathname === '/callback') {
        const message = error.message.startsWith('D1_') ? '登录会话保存失败' : 'GitHub 身份验证未完成'
        res=new Response('<meta charset="utf-8"><p>'+message+'。</p><a href="/login">重新登录</a>',{
          status:502,headers:{'Content-Type':'text/html;charset=utf-8'}
        })
      } else res=Response.json({error:details},{status:502})
    }
    const response=new Response(res.body,res)
    response.headers.set('Cache-Control','private, no-store')
    response.headers.set('Referrer-Policy','no-referrer')
    response.headers.set('X-Content-Type-Options','nosniff')
    response.headers.set('X-Robots-Tag','noindex')
    response.headers.set('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
    return response
  }
}
