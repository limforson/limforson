// 在受信任的本机运行 node studio/setup.mjs，通过 GitHub 应用清单注册并将凭据直接交给 Wrangler。
import { createServer } from 'node:http'
import { randomBytes } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { origin } from './worker/config.js'

// 每次注册仅允许对应的本地浏览器回调，不把密钥写入仓库、命令参数或日志。
const state = randomBytes(32).toString('hex')
const host = '127.0.0.1:48157'
const manifest = {
  name: 'limforson-studio-lf',
  url: origin,
  public: false,
  redirect_url: 'http://' + host + '/complete',
  callback_urls: [origin + '/callback'],
  hook_attributes: { url: origin + '/webhook', active: false },
  default_events: [],
  default_permissions: { contents: 'write' }
}
// 密钥走标准输入，不在命令行或日志中出现。
function configure(CLIENT_ID, CLIENT_SECRET) {
  return spawnSync('pnpm',['exec','wrangler','secret','bulk'],{
    input:JSON.stringify({CLIENT_ID,CLIENT_SECRET}),encoding:'utf8'
  }).status === 0
}
// 点击注册后由 GitHub 确认应用所有者和权限。回调仅接受一次性授权码。
const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('Content-Type','text/html; charset=utf-8')
  res.setHeader('X-Frame-Options','DENY')
  if (req.headers.host !== host) return res.end('无效请求')
  const url = new URL(req.url, 'http://' + host)
  if (url.pathname === '/manual' && req.method === 'POST' && req.headers.origin === 'http://'+host) {
    let body = ''
    for await (const chunk of req) {
      body += chunk
      if (body.length > 1500) return res.end('输入过长')
    }
    const params = new URLSearchParams(body)
    if (params.get('state') !== state) return res.end('请刷新页面')
    const id = params.get('client')?.trim()
    const secret = params.get('secret')?.trim()
    if (!id || !secret || !configure(id,secret)) return res.end('配置未完成，请检查输入和 Wrangler 状态。')
    res.end('配置已更新，请在 GitHub 的 Install App 页面仅授权 limforson/limforson。')
    server.close()
    return
  }
  if (url.pathname === '/') {
    const settings = new URLSearchParams({name:manifest.name,url:origin,public:'false',webhook_active:'false',contents:'write','callback_urls[]':origin+'/callback'})
    return res.end(`<title>limforson · GitHub App</title><main style="max-width:580px;margin:12vh auto;font:18px/2 sans-serif"><h1>连接 GitHub</h1><p>请使用 limforson 账户创建私有应用，安装时选择 Only select repositories，仅勾选 limforson/limforson。应用只需要仓库内容读写权限。</p><form method="post" action="https://github.com/settings/apps/new?state=${state}"><input type="hidden" name="manifest" value='${JSON.stringify(manifest)}'><button style="padding:14px">前往 GitHub 创建应用</button></form><hr><details><summary>如果 GitHub 拒绝清单，使用手动注册</summary><p><a target="_blank" rel="noopener" href="https://github.com/settings/apps/new?${settings}">打开预填设置</a>。Homepage URL 为 ${origin} ，Callback URL 为 ${origin}/callback 。关闭 Webhook，Contents 选 Read and write，仅当前账号安装。创建后点 Generate a new client secret，以下信息仅经本机写入 Cloudflare Secrets，切勿发送到聊天。</p><form action="/manual" method="post" autocomplete="off"><input type="hidden" name="state" value="${state}"><label>Client ID <input required name="client"></label><br><label>Client secret <input required type="password" name="secret"></label><br><button>写入 Worker</button></form></details></main>`)
  }
  const code = url.searchParams.get('code')
  if (url.pathname !== '/complete' || url.searchParams.get('state') !== state || !code) return res.end('无效回调')
  try {
    const response = await fetch('https://api.github.com/app-manifests/' + encodeURIComponent(code) + '/conversions', {method:'POST',headers:{'User-Agent':'limforson-studio'}})
    if (!response.ok) throw Error('注册失败')
    const app = await response.json()
    if (app.owner.id !== 17775192 || !app.client_secret) throw Error('应用所有者不符')
    if (!configure(app.client_id,app.client_secret)) throw Error('配置失败')
    res.writeHead(302,{location:'https://github.com/apps/'+encodeURIComponent(app.slug)+'/installations/new'})
    res.end()
    console.log('应用凭据已写入 Worker，等待完成仓库安装。')
    server.close()
  } catch {
    res.end('配置未完成，请检查 GitHub 应用设置与 Wrangler 登录状态。')
  }
})
server.listen(48157,'127.0.0.1',()=>console.log('http://'+host+'/'))
