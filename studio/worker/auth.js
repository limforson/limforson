import { adminId, origin } from './config.js'

// 使用短期、不可由脚本读取的主机 Cookie。回调需要允许 GitHub 顶层跳转。
const cookie = (key, value, age) => `__Host-${key}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${age}`
const read = (req, key) => (req.headers.get('cookie') || '').split(/; */).find(s => s.startsWith('__Host-' + key + '='))?.split('=')[1]
const encode = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/, '')
const decode = str => Uint8Array.from(atob(str.replaceAll('-','+').replaceAll('_','/')), c => c.charCodeAt(0))
const random = () => encode(crypto.getRandomValues(new Uint8Array(32)))
const digest = async text => encode(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))
// 每个会话独立密钥仅存在 HttpOnly Cookie，数据库保留摘要和密文。
const keyFor = sid => crypto.subtle.importKey('raw', decode(sid), 'AES-GCM', false, ['encrypt','decrypt'])

// 所有 OAuth 跳转固定目标地址，避免转发用户传入的重定向。
function redirect(url, cookies) {
  const headers = new Headers({location:url})
  for (const item of cookies) headers.append('Set-Cookie',item)
  return new Response(null,{status:303,headers})
}

// 仅使用 GitHub App 授权，不申请账户级 repo 权限。
export async function login(env) {
  const state = random()
  const verifier = random()
  const params = new URLSearchParams({
    client_id:env.CLIENT_ID, redirect_uri:origin+'/callback', state,
    code_challenge: await digest(verifier), code_challenge_method:'S256', allow_signup:'false'
  })
  return redirect('https://github.com/login/oauth/authorize?'+params,[cookie('flow',state+'.'+verifier,600)])
}

// GitHub 接口统一关闭缓存，令牌仅通过请求头发送。
export async function github(token, path, payload) {
  const response = await fetch('https://api.github.com'+path,{
    method:payload?'POST':'GET',
    headers:{Authorization:'Bearer '+token, 'User-Agent':'limforson-studio',Accept:'application/vnd.github+json','Content-Type':'application/json'},
    body:payload ? JSON.stringify(payload) : undefined,
    // 当前 Workers 兼容日期支持 manual；下方通过 ok 拒绝所有重定向，避免转发令牌。
    redirect:'manual', cache:'no-store'
  })
  if (!response.ok) throw new Error('GitHub 请求失败，请检查应用安装权限或重新登录。')
  return response.json()
}

// 校验一次性授权状态、账号数字 ID 后再建立最长两小时的服务端会话。
export async function callback(req,env) {
  const params = new URL(req.url).searchParams
  const [state, verifier] = (read(req,'flow') || '').split('.')
  if (!state || !verifier || state !== params.get('state') || !params.get('code')) return new Response('授权已失效，请重新登录。',{status:403})
  const response = await fetch('https://github.com/login/oauth/access_token',{
    method:'POST',redirect:'manual',headers:{Accept:'application/json','User-Agent':'limforson-studio'},
    body:new URLSearchParams({client_id:env.CLIENT_ID,client_secret:env.CLIENT_SECRET,code:params.get('code'),code_verifier:verifier,redirect_uri:origin+'/callback'})
  })
  if (!response.ok) return new Response('GitHub 授权服务暂时不可用，请从后台首页重新登录。',{status:502})
  const {access_token:token} = await response.json()
  if (!token) return new Response('GitHub 授权码失效，请从后台首页重新登录。',{status:403})
  if ((await github(token,'/user')).id !== adminId) return new Response('仅限指定管理员登录。',{status:403})
  const sid = random()
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const encrypted = await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyFor(sid),new TextEncoder().encode(token))
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE expires<=?').bind(Date.now()),
    env.DB.prepare('INSERT INTO sessions VALUES(?,?,?)').bind(await digest(sid),encode(iv)+'.'+encode(encrypted),Date.now()+7200000)
  ])
  return redirect(origin+'/',[cookie('flow','',0),cookie('session',sid,7200)])
}

// 任何后台资源请求都必须经过此处；过期或注销立即拒绝。
export async function session(req,db) {
  const sid = read(req,'session')
  if (!sid || !/^[\w-]{43}$/.test(sid)) return null
  const id = await digest(sid)
  const row = await db.prepare('SELECT secret FROM sessions WHERE id=? AND expires>?').bind(id,Date.now()).first()
  if (!row) return null
  const [iv,data] = row.secret.split('.').map(decode)
  const token = await crypto.subtle.decrypt({name:'AES-GCM',iv},await keyFor(sid),data)
  return {id,token:new TextDecoder().decode(token)}
}

// 注销时删除数据库会话，旧 Cookie 不能再次使用。
export async function logout(db,id) {
  await db.prepare('DELETE FROM sessions WHERE id=?').bind(id).run()
  return new Response(null,{status:204,headers:{'Set-Cookie':cookie('session','',0)}})
}
