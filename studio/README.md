# limforson 内容后台

后台独立部署到 Cloudflare Workers。公开博客由 GitHub Pages 部署。使用 GitHub App 登录，仅允许服务端配置的数字账号 ID。

## 日常使用

- 从博客右上角进入后台，在 GitHub 确认登录。会话最长两小时。离开公用设备前请退出登录。
- 新建时选择所属模块。正文填写 Markdown，标题由表单自动生成。课程的第一个围栏代码块用于速查卡片，HTML 示例应放入围栏代码块。
- 保存草稿写入 D1。已发布文章的线上版本在重新发布前保持不变。关闭页面前先保存。
- 发布和下线会提交到公开仓库的 main 分支。请到「部署记录」检查 Pages 结果。部署失败时线上仍可能显示旧版，修正后重新发布。
- 下线前会保留可编辑副本。如果已有新草稿，优先保留新稿。恢复后回到草稿。公开仓库的历史提交不会被抹除。
- 课程按基础、进阶、实践排序，指定课次会限制在对应阶段内。精选笔记下线后首页回退到最新笔记。
- 版本冲突时先复制未保存文字，再刷新页面合并变更。原型的浏览器本地草稿不会上传。

## 维护

使用 Node.js 24 和 pnpm。首次运行 `pnpm install --frozen-lockfile`。运行 `pnpm studio:test` 测试内存数据库和模拟 GitHub 读写，运行 `pnpm studio:build` 构建后台。

修改 Worker 或管理界面后，用已登录 Cloudflare 的账号执行 `pnpm studio:deploy`。若有新迁移，先执行 `pnpm exec wrangler d1 migrations apply limforson-studio --remote`。普通文章发布无需重复部署 Worker。

GitHub App 仅安装在目标仓库，使用 Contents 读写权限。保持登录回调与 studio/worker/config.js 中的域名加上 /callback 一致。CLIENT_ID 与 CLIENT_SECRET 通过 Wrangler Secrets 管理。切勿将真实密钥写进仓库。已有应用无需再次运行 setup.mjs。
