# 发布、版本与回滚

> 角色：发布规则、Toy CLI 用法、Token 与回滚 ｜ 最后核对：2026-12-17
> 最短部署入口见根目录 [README.md](../README.md)；本文记录细节与边界。当前仓库**尚未创建任何 Toy**。

## 发布制品规范

- 只上传 `dist/`（目录或标准 `.zip`），必须包含根级 `index.html`。
- 资源必须相对路径 `./`（Vite 已配置 `base: './'`），不生成 sourcemap（`sourcemap: false`）。
- 排除 `node_modules/`、源码 `src/`、`docs/`、`.scratch/`、`.env*`、`package*.json`、锁文件、`.map` 等非运行文件。
- 控制文件数：零碎小图合并为图集/雪碧图，零散静态配置合并为少量 `.json`/`.js`；Vite 已把小于 4KB 资源内联。当前 starter 产物为 `index.html` + 1 个 CSS + 1 个 JS。
- 前端路由使用 hash 模式（如 `#/page`），避免在 `/toy/<path>/` 子路径刷新 404。

发布前本地确认：

```powershell
pnpm typecheck
pnpm build
pnpm check:docs
Get-ChildItem dist -Recurse | Select-Object FullName,Length
```

检查 `dist/` 无 `.map`、无源码、无密钥，且 `index.html` 中引用为 `./assets/...`。

## 首次创建 Toy（外部写入，先确认）

1. `toy whoami` 确认登录身份；未登录则 `toy login`（由用户在浏览器完成授权）。
2. 查看 `toy create --help` 核对当前版本参数（参数以本机 `toy --help` 为准）。已知可用选项：`--title`、`--slug`、`--category`（`GAME | INTERACTIVE_PLAY | TOOL | TEST | GUIDE | COLLECTION | OTHER`）、`--icon`、`--poster`、`--theme`、`--visibility`（`link-only | password | public`）、`--watermark`、`--app-only`、`--yes`。
3. 向项目所有者确认：Toy 标题、slug、分类、可见性、图标/海报/主题等；确认后执行（示例，按实际参数替换）：

```powershell
toy create ./dist --title "AI Toys" --slug ai-toys --category TOOL --visibility link-only --yes
```

4. 记录 CLI 输出（Toy ID、预览链接、审核状态）到 [operations.md](operations.md)，并在回复中告知所有者。

## 更新已有 Toy

```powershell
toy update <toy-id> ./dist --yes
```

- 只传 `dist/`；更新前确认目标 `<toy-id>` 与当前分支/提交正确，避免覆盖错误 Toy。
- 如平台生成预览链接，在浏览器与 B站 App 内实测后再告知所有者；审核/发布状态以 `toy --help` 提供的查询命令为准。
- `toy update --help` 的其它参数以本机版本输出为准，不猜测未验证的参数。

## CI 与 Deploy Token

- `toy token` 管理 CI Deploy Token：只能绑定**已存在**的单个 Toy，只能查询/预览/更新，不能创建新 Toy；默认有效期 30 天，最长 90 天，完整值只展示一次；有限频。
- 典型 CI 用法（示例来自 CLI 帮助）：

```powershell
# 在 CI 密钥库中设置 TOY_SESSION_TOKEN，不要写进仓库或日志
TOY_SESSION_TOKEN=<token> toy update <toy-id> ./dist --yes --json
```

- PowerShell 中设置环境变量用 `$env:TOY_SESSION_TOKEN = '<token>'`（仅当前会话）；不要把它写进 `.env` 提交。
- 当前仓库未配置任何 CI workflow；如新增，必须在 PR 中说明触发条件、目标 Toy 与密钥配置方式。
- 令牌创建、吊销、轮换以 `toy token --help` 为准，并遵循 [security-privacy.md](security-privacy.md)。

## 版本记录与发布日志

- `package.json` 的 `version` 仅标识仓库包版本（当前 `0.1.0`）；每次对外发布需在 [operations.md](operations.md) 的发布记录表登记：日期、Toy ID、包版本、Git 提交、变更摘要、预览/线上链接、验证人。
- 发布相关变更提交信息用 `feat:`/`fix:`/`docs:` 等常规类型，中文简述，不加 GT 单号（除非用户另有要求）。
- 首次发布后把线上状态同步回本文与 [operations.md](operations.md)、[roadmap.md](roadmap.md)。

## 回滚

平台侧是否支持直接回退历史版本尚未验证；可复现的安全回滚路径：

1. 在本地选择上一个已验证的提交（`git log --oneline` 核对，优先使用已发布记录中的提交哈希）。
2. `git switch --detach <good-commit>`（或干净 worktree/克隆），执行 `pnpm install --frozen-lockfile`、`pnpm typecheck`、`pnpm build`。
3. 与所有者确认回滚目标 Toy，再执行 `toy update <toy-id> ./dist --yes`。
4. 在 [operations.md](operations.md) 记录回滚原因、目标提交与验证结果；不要删除远端提交或 force push。

若故障只涉及单个资源或文案，优先 `git revert <bad-commit>` 生成新提交后重新构建发布，保持主分支历史线性可追溯。
