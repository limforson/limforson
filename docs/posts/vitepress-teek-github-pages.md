---
title: 从第一篇 Markdown 到个人博客：用 VitePress、Teek 和 GitHub Pages 上线
published: "2026-12-30"
topic: VitePress
featured: false
description: Windows 和 macOS 都能跟着做。一起搭建「岛屿来信」，写一篇文章，接入 Teek，再让 GitHub 自动构建发布。附可运行源码和 404 排查方法。
---

# 从第一篇 Markdown 到个人博客：用 VitePress、Teek 和 GitHub Pages 上线

有个挺适合拿来当第一篇博文的题目：**我是怎么把这篇文章发上网的？**

先在电脑上写下第一段，等博客上线，再用手机打开那个网址，给文章补一句「现在你能读到它了」。这一来一回，建站、写作、发布和更新就全走过了一遍。

我给这次的小站起了个名字，叫「岛屿来信」。下面是按文中配置跑出来的首页。你可以把站名换成自己的，哪怕暂时只有一篇文章，也值得给它一个地址。

[![示例站首页：深青色横幅下，Teek 自动列出了第一篇文章、作者、分类、标签和摘要](/guides/teek/home.png)](/guides/teek/home.png)

*图 1 · 用文末源码在本地模拟 GitHub Pages 的项目路径。点击配图可查看原图。*

**想先跑起来？** [下载完整示例 my-blog.zip](/guides/teek/my-blog.zip)，装好下一节的工具后解压，打开含 `package.json` 的文件夹，在终端运行 `pnpm install --frozen-lockfile` 和 `pnpm dev`。看到首页，就可以跳到[检查构建结果](#build)。想弄懂每个文件的作用，接着往下做，两条路线选一条就好。

## 1. 开工前，先看一篇文章怎么上网

你在电脑上写 Markdown，**VitePress** 把它生成网页，**Teek** 负责把文章排成博客。最后，**GitHub Actions** 在每次推送后替你构建，**GitHub Pages** 给生成的网页一个公开网址。

[![从 docs/posts/hello.md 开始，推送 main，Actions 生成 dist，Pages 发布到网站](/guides/teek/pipeline.svg)](/guides/teek/pipeline.svg)

*图 2 · 以后写第二篇、第三篇文章，重复前两步就够了。*

本文使用免费 GitHub 账号、**公开仓库**和 GitHub 提供的默认域名，不用先租服务器或买域名。源码和文章都能被别人看到，密码、令牌、私人草稿不要放进仓库。Pages 适合公开静态页面，登录系统和数据库需要另外安排。

### 两种电脑，先打开同一种工作环境

准备一个 [GitHub 账号](https://github.com/signup)、[VS Code](https://code.visualstudio.com/) 和下面两样工具。本文选用 **Node.js 24 LTS**，安装时会一起装好 npm。

| 操作 | Windows | macOS |
| --- | --- | --- |
| 安装 [Node.js](https://nodejs.org/zh-cn/download) | 选 Windows 安装程序 `.msi`，按默认步骤安装 | 选 macOS 安装包 `.pkg`，按提示安装 |
| 安装 [Git](https://git-scm.com/install/) | 选 Git for Windows，安装后重开终端 | 在「终端」运行 `git --version`，若弹出开发者工具安装提示，按提示完成 |
| 打开命令行 | 按 Win + R，输入 `cmd`，回车 | 按 ⌘ + 空格，输入「终端」，回车 |
| 找到隐藏文件 | 资源管理器的「查看 → 显示」中勾选文件扩展名和隐藏的项目 | Finder 中按 ⌘ + Shift + . 切换隐藏文件显示 |

打开新终端，一行一行执行，输入完一行按一次回车。

```sh
node -v
npm -v
git --version
npm install -g pnpm@10.33.0
pnpm -v
```

看到 `v24.x.x`、npm 和 Git 版本号，最后一行显示 `10.33.0`，就准备好了。这里用 pnpm 管理项目依赖，固定版本是为了让你的电脑和 GitHub 使用相同工具。

::: tip 终端第一步就卡住了？
Windows 如果提示「禁止运行脚本」，看看窗口标题是不是 PowerShell。换到 **命令提示符（cmd）**，或把命令里的 npm、pnpm 分别写成 `npm.cmd`、`pnpm.cmd`，无需修改系统执行策略。

macOS 如果安装全局工具时报 `EACCES`，可以用 [pnpm 官方安装指南](https://pnpm.io/zh/installation) 中的独立安装方式，或用 Node 版本管理器安装到用户目录。不要给整个系统目录开放写权限。
:::

## 2. 从一个空文件夹开始

在 VS Code 用「文件 → 打开文件夹」打开你平时放项目的目录，比如「文稿」。选择「终端 → 新建终端」。Windows 用户可以点终端面板中加号旁的下拉箭头，选择 **Command Prompt**。

以下命令两边都能用。如果你已经建好了空的 `my-blog` 并在 VS Code 中打开它，就从第三行开始。

```sh
mkdir my-blog
cd my-blog
pnpm init
pnpm add -D -E vitepress@1.6.4 vitepress-theme-teek@1.6.3 vue@3.5.48
npm pkg set scripts.dev="vitepress dev docs" scripts.build="vitepress build docs" scripts.preview="vitepress preview docs"
```

`pnpm init` 会生成项目清单 `package.json`。最后一行只是帮你在这份清单里写入三条快捷命令，安装依赖仍然用 pnpm。打开清单确认能看到 `"packageManager": "pnpm@10.33.0"`，如果没有，补跑 `npm pkg set packageManager=pnpm@10.33.0`。后面的自动部署会用到它。

示例在 macOS 上用 Node.js 24.15.0 和 pnpm 10.33.0 验证过，命令按 Windows 的 cmd 和 macOS 的终端通用写法整理。以后想升级，先确认 Teek 支持你要装的 VitePress 版本。遇到安装提示 `Ignored build scripts` 时，先试后面的构建命令；如果确实缺少 esbuild 二进制文件，再用 `pnpm approve-builds` 审核对应依赖，不要全选放行。

### 文件应该放在哪？

现在用 VS Code **重新打开刚创建的 my-blog 文件夹**。之后的命令都在这里执行。下面是最终目录，可以先对着它新建文件，内容马上就填。

```text
my-blog/
├── .github/
│   └── workflows/
│       └── pages.yml         自动部署说明书
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts        站名、导航、部署路径
│   │   └── theme/
│   │       └── index.ts      启用 Teek 和主题样式
│   ├── posts/
│   │   └── hello.md          第一篇文章
│   └── index.md              网站首页
├── .gitignore                告诉 Git 跳过哪些文件
├── package.json              pnpm init 生成
└── pnpm-lock.yaml            安装依赖后生成
```

注意两个小圆点：`.github` 和 `.vitepress` 都带点。前者与 `docs` 同级，后者在 `docs` 里面。用 VS Code 左侧资源管理器创建这些文件最方便，也能避免 Windows 把文件悄悄保存成 `hello.md.txt`。

## 3. 让 Teek 接管首页

应用主题有两处要接线。一处告诉 VitePress 用哪个界面，另一处告诉 Teek 这个博客叫什么、首页放什么。

**第一处，`docs/.vitepress/theme/index.ts`。** 直接粘贴下面三行。第二行引入样式，少了它，网页上可能有文字却没有正常排版。

```ts
import Teek from 'vitepress-theme-teek'
import 'vitepress-theme-teek/index.css'

export default Teek
```

**第二处，`docs/.vitepress/config.mts`。** 下面是完整文件。先改「岛屿来信」「小林」和简介就好，开头推导 `base` 的几行留到部署时再看。

```ts
import { defineConfig } from 'vitepress'
import { defineTeekConfig } from 'vitepress-theme-teek/config'

// 本地走根路径，部署时从仓库名推导站点路径。
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/')
const base = repo && repo.toLowerCase() !== owner.toLowerCase() + '.github.io'
  ? '/' + repo + '/'
  : '/'

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: '岛屿来信',
  description: '写代码，也写生活。',
  extends: defineTeekConfig({
    author: { name: '小林' },
    banner: {
      bgStyle: 'pure',
      pureBgColor: '#124b50',
      description: '写代码，也写生活。'
    },
    homeCardListPosition: false
  }),
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '第一篇文章', link: '/posts/hello.html' }
    ]
  }
})
```

这里的 `banner` 决定横幅的底色和文案，`homeCardListPosition: false` 收起侧边卡片，让第一篇文章占据主要位置。想看看侧栏长什么样，把 `false` 改成 `'right'` 再刷新。

最后打开 **`docs/index.md`**，只写这三行，第一行前面别留空行。

```md
---
layout: home
---
```

这三行叫 Frontmatter，可以把它理解成写给主题看的页签。这里标记「这页是首页」，Teek 就能按博客首页排版。

## 4. 第一篇文章，写点你自己的东西

打开 **`docs/posts/hello.md`**，粘贴下面的完整示例。日期和正文都可以换掉，先保留文件名，因为导航里的「第一篇文章」指向它。

````md
---
title: 今天，我有了自己的博客
date: 2026-12-30 12:00:00
categories:
  - 写作
tags:
  - VitePress
---

# 今天，我有了自己的博客

第一篇文章，留给那个终于开始动手的自己。

<!-- more -->

## 我想写什么

- 项目里踩过的坑
- 学会的第一个 CSS 动画
- 读完一本书之后，还想记住的三句话

## 给未来的自己

```js
console.log('你好，世界！')
```
````

试着把第一句换成「我在周三晚上搭好了这个博客」。保存后，你会发现这一句也出现在首页。秘密在 `<!-- more -->`：它前面的内容会成为这篇文章的摘要。把它放在读者刚刚产生好奇心的地方，比硬切前一百个字自然得多。

在项目根目录运行：

```sh
pnpm dev
```

终端会打印一个以 `http://localhost:` 开头的地址。按住 Windows 的 Ctrl 或 Mac 的 ⌘ 点击链接，也可以复制到浏览器。**以终端实际打印的端口为准**。保持窗口运行，点首页的「阅读全文」，现在应该能看到这页。

[![第一篇文章详情，左侧为文章标题，中间有列表、小标题和一段 JavaScript 高亮代码](/guides/teek/post.png)](/guides/teek/post.png)

*图 3 · 文件名 hello.md 对应网址 posts/hello.html。代码块起始处的 js 让 VitePress 知道如何上色。*

想确认自己真的改对了文件？把 `console.log` 里的「世界」换成你的名字，保存，看浏览器是否跟着更新。完成后按 **Ctrl + C** 停止服务，Mac 上这里也用 Ctrl。Windows 如果询问是否终止批处理，输入 `Y` 再回车。

## 5. 先在本地演练一次发布 {#build}

```sh
pnpm build
pnpm preview
```

等第一条显示 `build complete`，再运行第二条。用终端给出的地址检查首页、文章和刷新后的文章页。确认无误后再按 Ctrl + C。

这次浏览器读的是 `docs/.vitepress/dist` 里的成品。GitHub 也会生成这个目录，所以你只需提交原稿和配置。把下面内容写进根目录的 **`.gitignore`**。

```text
node_modules/
docs/.vitepress/cache/
docs/.vitepress/dist/
.DS_Store
.env
.env.*
```

### 同一篇文章，为什么能有两个不同地址？

假设 GitHub 用户名叫 `lin`。仓库用什么名字，会决定浏览器从哪里加载网页、脚本和图片。

[![项目仓库 my-blog 的地址包含 /my-blog/；个人站点仓库 lin.github.io 使用根路径 /](/guides/teek/paths.svg)](/guides/teek/paths.svg)

*图 4 · 橙色部分就是 base。lin 是举例用的用户名，请换成自己的。*

- 仓库叫 `my-blog`，默认站点为 `https://lin.github.io/my-blog/`。
- 仓库恰好叫 `lin.github.io`，默认站点为 `https://lin.github.io/`。
- 如果仓库只叫 `lin`，它可以展示 GitHub 个人资料 README，但 Pages 地址仍然带 `/lin/`。我自己的[博客](https://limforson.github.io/limforson/)就属于这种情况。

还记得配置开头的 `GITHUB_REPOSITORY` 吗？GitHub Actions 会自动提供形如 `lin/my-blog` 的值，配置由此算出 `/my-blog/`。本地通常没有这个变量，所以直接使用 `/`。导航链接保持 `/posts/hello.html` 即可，不要再手动拼一次仓库名。

本文使用 GitHub 默认域名。如果以后把站点直接挂在独立域名的根目录，要根据实际发布位置调整 `base`。

## 6. 把代码交给 GitHub

### 先建一个空仓库

登录 GitHub，打开 [New repository](https://github.com/new)。选择自己的账号，仓库名填 `my-blog`，可见性选 **Public**。建议先不勾选 README、.gitignore 或许可证，避免远端先生成一份提交历史。点击 **Create repository**。

复制页面提供的 **HTTPS** 仓库地址，结尾一般是 `.git`。在 VS Code 的项目根目录运行：

```sh
git init -b main
git add .gitignore package.json pnpm-lock.yaml docs
git status
```

花几秒看一眼待提交清单。应该能看到文章、配置和锁文件。如果里面出现 `node_modules`、`dist` 或密钥，先停下来检查忽略规则。

确认后，把下方 `YOUR_NAME` 换成自己的用户名。如果仓库名不同，直接用刚才复制的完整地址替换示例地址。

```sh
git commit -m "写下第一篇博客"
git remote add origin https://github.com/YOUR_NAME/my-blog.git
git push -u origin main
```

第一次推送可能会打开浏览器要求登录 GitHub。按提示授权即可。若终端提示输入密码，GitHub 的 HTTPS Git 操作不接受账号密码，可以参考[官方凭据管理指南](https://docs.github.com/zh/get-started/git-basics/caching-your-github-credentials-in-git)。令牌不要写进远端地址或配置文件。

::: details 第一次提交出现 Author identity unknown 怎么办？
Git 需要知道提交记录上写谁。把下面两项换成你的署名和邮箱，再重新执行刚才失败的 `git commit`。以下设置只影响当前仓库。

```sh
git config user.name "你的署名"
git config user.email "你的提交邮箱"
```

公开提交会显示作者邮箱。想隐藏私人邮箱，可以在 GitHub 的 **Settings → Emails** 找到自己的 noreply 地址。
:::

### 给 Pages 选对发布来源

进入**这个仓库**的设置，按下面的英文标签一路找过去。手机或窄屏上，有些入口可能藏在更多菜单里。

```text
仓库 Settings
└─ 左侧 Pages
   └─ Build and deployment
      └─ Source → GitHub Actions  ✓
```

这一步先完成，再推送下一节的工作流。这样 GitHub 收到部署请求时，已经知道站点由 Actions 发布。没有看到设置入口时，先确认你是仓库管理员，再检查仓库是否公开以及账号计划是否支持 Pages。

## 7. 最后一次手动配置，以后只管写文章

在根目录创建 **`.github/workflows/pages.yml`**。前面已经建过的，打开它填入下面的内容。YAML 用空格缩进，整段复制最省心。

```yaml
name: Deploy blog
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

# 生产部署串行执行，避免中途打断正在发布的版本。
concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 0
          persist-credentials: false
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v6
        with:
          node-version: 24
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: docs/.vitepress/dist

  deploy:
    needs: build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    timeout-minutes: 10
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

先记住其中三处，日后改项目就有方向了。

1. `branches: [main]` 决定哪条分支的推送会发布。文中初始化的分支就叫 main。
2. `pnpm install --frozen-lockfile` 按锁文件安装。忘了提交 `pnpm-lock.yaml`，自动构建就可能停在这里。
3. `path: docs/.vitepress/dist` 指向成品目录。如果你把 `docs` 改成其他名字，构建命令和上传路径要一起改。

推送这份工作流：

```sh
git add .github/workflows/pages.yml
git commit -m "用 GitHub Actions 发布博客"
git push
```

打开仓库顶部的 **Actions → Deploy blog**，点最新一次运行。看见 `build` 和 `deploy` 两个绿色对勾，再点部署任务下方的站点链接。第一次发布可能需要等几分钟。

打开刚才的网址，点进文章，再刷新一次。最后关掉电脑上的本地服务，拿手机打开同一个网址。手机也能读到那句「你好，世界！」，这才是你的公开博客。

## 8. 404 时，先别急着重装

这个博客曾经碰到过一次很有迷惑性的故障：依赖安装成功，网页生成成功，上传产物也成功，偏偏最后的 `deploy` 报了 404。检查后发现，仓库的 Pages 当时没有启用。恢复发布来源、重跑部署，站点就回来了。

所以，先问一句：**404 出现在 Actions 日志里，还是浏览器里？**

| 你看到的现象 | 先检查这里 |
| --- | --- |
| Actions 里没有 Deploy blog | 在 GitHub 网页确认 `.github/workflows/pages.yml` 已提交到 main，且仓库允许 Actions 运行。 |
| build 红了 | 展开第一个失败的步骤。本地跑 `pnpm build`，检查无效链接、文件名大小写和锁文件。 |
| build 绿了，deploy 报 404 | 回到 Settings → Pages，确认 Source 为 GitHub Actions，再到失败的运行中选 Re-run jobs → Re-run failed jobs。 |
| 首页 404 | 从 Settings → Pages 复制实际发布地址。项目站容易漏掉仓库名，也要确认最后一次部署已成功。 |
| 首页有字，但样式或图片没了 | 打开浏览器开发者工具的 Network，刷新后看失败的资源地址。若请求跑到域名根目录或重复出现两次仓库名，优先检查 `base`。 |
| 首页正常，点文章才 404 | 核对 `hello.md` 与导航里的 `hello.html`。文件名大小写必须一致，Linux 构建环境会区分它们。 |

::: tip 本地改好了，网站怎么还是旧的？
本地预览和线上网站是两份文件。先看 `git status` 有没有未提交的修改，再看 Actions 最新一条运行是否对应刚刚推送的提交。只有两处都对上了，再去排查浏览器缓存。
:::

## 9. 给第一篇文章补上一句

回到 `docs/posts/hello.md`，末尾加上开头约好的那句话：「现在你能读到它了。」

```sh
pnpm build
git add docs/posts/hello.md
git commit -m "补上博客上线后的第一句话"
git push
```

下次想写新的，直接在 `docs/posts/` 里建一个 `second.md`，换掉标题、日期和正文，再把上面命令中的文件名改成 `second.md`。Teek 会把新文章放进首页列表，不需要给每篇文章手动加一项导航。

到这里，第一篇博文算是写完了。第二篇可以从今天最想记住的那个小问题写起。比如，为什么我的网站地址里多了一段仓库名？

## 用到的源码与官方资料

- [下载「岛屿来信」完整源码](/guides/teek/my-blog.zip) · 包含依赖锁文件、Teek 配置、示例文章和部署工作流，不含依赖目录。
- [VitePress 快速开始](https://vitepress.dev/zh/guide/getting-started) · 目录、配置文件与开发命令。
- [VitePress 部署指南](https://vitepress.dev/zh/guide/deploy) · 站点路径和 GitHub Pages 部署。
- [Teek 主题文档](https://vp.teek.top/) · 进入「指南」继续配置横幅、卡片和文章列表。
- [Teek 源码与版本记录](https://github.com/TeekHub/vitepress-theme-teek) · 升级前查看主题和 VitePress 的兼容说明。
- [GitHub Pages 发布源设置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · 对照仓库设置。
- [GitHub Pages 自定义工作流](https://docs.github.com/zh/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · 检查构建产物和部署权限。
- [GitHub Pages 404 排查](https://docs.github.com/zh/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites) · 部署后无法访问时使用。
