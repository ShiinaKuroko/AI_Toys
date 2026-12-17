---
name: toy-deploy
description: 构建并发布、更新、回滚 Toy 或管理 CI Deploy Token 时使用：以根目录 README 为部署入口，按门禁与确认流程只上传 dist 生产制品。
---

# Toy 发布与回滚（toy-deploy）

## 先读哪些

1. 根目录 [README.md](../../../README.md)：**项目部署入口**，按其中最短路径执行。
2. [docs/release.md](../../../docs/release.md)：完整发布规则、制品规范、版本记录与回滚。
3. [docs/testing.md](../../../docs/testing.md)：发布前门禁与手工验收；[docs/security-privacy.md](../../../docs/security-privacy.md)：凭据与 Token 安全；[docs/operations.md](../../../docs/operations.md)：发布记录。

## 外部操作确认（必须先做）

- `toy create`、`toy update`、`toy token` 创建/吊销、回滚线上版本、push 都是真实外部写入：执行前向用户说明要操作的对象（仓库/分支或 Toy ID）、影响（新建/覆盖预览或线上、可见性、Token 有效期）并取得明确同意；本轮已明确授权且范围锁定的操作可连续完成。
- 不擅自决定标题、slug、分类、可见性；按用户确认的值执行。
- 登录交互（`toy login`）需要用户在浏览器完成授权，不替用户输入密码、验证码或令牌。

## 发布流程

1. **确认环境**：`git status`、`git branch --show-current`、`git log -1 --oneline`；确认工作区与提交是预期版本。新环境 `pnpm install --frozen-lockfile`。
2. **跑门禁**：`pnpm typecheck`、`pnpm build`、`pnpm check:docs`；涉及界面的改动已预览/验收，真实 App 未验证项要如实告知。
3. **检查制品**：只发布 `dist/`；确认根级 `index.html`、相对 `./assets/...` 引用、无 `.map`/源码/`node_modules`/`.env`/密钥；用 `Get-ChildItem dist -Recurse | Select-Object FullName,Length` 核对体积与文件数。若混入整个图鉴资产库（约 50 MB）或大量零碎文件，停止并修正后再发。
4. **核对 CLI**：`toy version`（或 `toy --version`，以帮助为准）、`toy whoami`；未登录则让用户运行/配合 `toy login`。执行前用 `toy create --help`/`toy update --help` 确认当前版本参数，不编造 flag。
5. **创建或更新**：

```powershell
# 首次创建（参数按用户确认值替换）
toy create ./dist --title "<标题>" --slug <slug> --category TOOL --visibility link-only --yes
# 更新已有 Toy
toy update <toy-id> ./dist --yes
```

   只传 `./dist`；不传仓库根目录、源码或 `node_modules`。保留命令输出（Toy ID、预览链接、状态），不要把任何令牌打印到日志。
6. **发布后**：按 [docs/operations.md](../../../docs/operations.md) 在桌面与真实 App 验证预览/线上；记录发布记录（日期、Toy ID、包版本、Git 提交、摘要、链接、验证人）；用 `docs-maintenance` 更新 `docs/operations.md`、`docs/release.md` 与必要时 [docs/roadmap.md](../../../docs/roadmap.md) 状态。

## CI Deploy Token

- 只为**已创建**的 Toy 申请；`toy token` 创建的令牌默认 30 天、最长 90 天，完整值只展示一次，仅能查询/预览/更新绑定 Toy。
- 存进 CI 密钥库并映射为 `TOY_SESSION_TOKEN`；不在仓库、文档、聊天记录或终端输出中回显完整值。
- 示例：`TOY_SESSION_TOKEN=<token> toy update <toy-id> ./dist --yes --json`（CI 环境）；PowerShell 临时设置用 `$env:TOY_SESSION_TOKEN`。
- 令牌创建/吊销/轮换命令以 `toy token --help` 为准；泄露时先吊销/轮换并告知用户。

## 回滚

- 平台回滚能力未验证；采用可复现重建：选已验证的旧提交 → 干净检出/worktree → `pnpm install --frozen-lockfile` → `pnpm typecheck`、`pnpm build` → 经用户确认后 `toy update <toy-id> ./dist --yes`。
- 小故障优先 `git revert` 生成新提交再发布；不 force push、不删远端历史；在 [docs/operations.md](../../../docs/operations.md) 记录回滚原因与目标提交。

## 禁止

- 不上传源码、node_modules、整库资产或含 sourcemap 的目录；不绕过 `dist/` 直接传散文件（除非平台文档明确要求且用户同意）。
- 不凭记忆使用未在当前 CLI `--help` 出现的参数或命令；不伪造“发布成功/真机已验证”。
- 不在日志、提交、文档里写入 session 或 Token。
