# 开发与发布环境

> 角色：新电脑从零配置、版本基线、登录与排障 ｜ 最后核对：2026-12-17（在本机实测）

## 版本基线（2026-12-17 实测）

| 工具 | 实测版本 / 约束 | 来源与说明 |
| --- | --- | --- |
| 操作系统 | Windows（PowerShell 7 可用）；macOS/Linux 同理 | 项目脚本均为跨平台 Node/pnpm 命令 |
| Git | 2.54.0.windows.1 | 需支持 LF 规范；见 `.gitattributes` |
| Node.js | v24.16.0；`package.json` 要求 `>=22.12.0` | `.nvmrc` 固定 `24.16.0`；Vite 8 要求 `^20.19.0 \|\| >=22.12.0` |
| pnpm | 11.28.5 | `package.json` 的 `packageManager` 锁定 |
| Vite / TypeScript | `^8.4.4` / `^7.0.2` | 开发依赖，由锁文件固定实际版本 |
| Toy CLI（可选） | v0.9.0（commit 5efd34a） | 仅发布/线上查询需要；登录态存于用户目录 `~/.toy/session.json`，不入库 |

## 新电脑从零配置

### 1. 安装基础工具

1. 安装 Git 与 Node.js 24 LTS（或使用 nvm/fnm 等版本管理器，项目根目录 `.nvmrc` 为 `24.16.0`）。
2. 确认 `node -v` 与 `npm -v` 可用。
3. 启用 pnpm 11.28.5，二选一：

```powershell
corepack enable
corepack prepare pnpm@11.28.5 --activate
# 若本机没有 corepack，可改用：npm install -g pnpm@11.28.5
pnpm -v
```

### 2. 获取代码并安装依赖

```powershell
git clone https://github.com/ShiinaKuroko/AI_Toys.git
cd AI_Toys
pnpm install --frozen-lockfile
```

### 3. 验证本地环境

```powershell
pnpm typecheck
pnpm build
pnpm check:docs
pnpm dev --host 127.0.0.1 --port 5173 --strictPort
```

打开 `http://127.0.0.1:5173/`（或 `pnpm preview` 预览 `dist/`）。普通浏览器可以开发 UI；部分 Toy SDK 能力只在 B站 App / Toy 页面可用，页面会自动探测并降级。

### 4. 仅发布时需要：安装并登录 Toy CLI

```powershell
# Windows PowerShell（官方安装脚本）
irm https://boss.hdslb.com/toy-cli/toy/install.ps1 | iex
# 重新打开终端后验证
toy version
toy login
toy whoami
```

- 本机安装位置为 `%LOCALAPPDATA%\Programs\toy\toy.exe`，安装脚本会把它写入用户 PATH；当前已打开的旧终端需重开或手动把该目录加入 `$env:Path`。
- `toy login` 会打印 B站 OAuth 授权链接并在本机等待回调，由用户在浏览器完成授权；登录成功输出当前 uid 与昵称。macOS/Linux 安装命令见 [reference/toy-cli.md](reference/toy-cli.md)。
- CLI 的登录态只属于当前用户，不要复制他人 session、不要把 session 或 Deploy Token 放进仓库。

## 常见问题

| 现象 | 可能原因 | 处理 |
| --- | --- | --- |
| `toy` 不是可识别的命令 | 安装后当前终端 PATH 未刷新 | 重开终端；或把 `%LOCALAPPDATA%\Programs\toy` 加入当前会话 PATH 后重试 |
| 页面显示“SDK 未加载” | 无法访问 `s1.hdslb.com`、脚本被移除或拦截 | 检查网络与 [index.html](../index.html) 中 SDK `<script>` 是否保留；不要在本地复制或改造 SDK 脚本 |
| 能力显示“不支持” | 在桌面浏览器或无该能力的容器中 | 属正常降级；需在 B站 App / Toy 页面内验证对应能力 |
| 端口被占用 | 上次 dev/preview 进程未退出 | 关闭旧进程，或换端口并同步更新访问地址 |
| PowerShell 阻止运行 `pnpm.ps1` | 本机执行策略限制 | 用 `pnpm.cmd` 或在允许的终端策略下运行；不要为此修改仓库脚本 |
| `pnpm install --frozen-lockfile` 报锁文件不一致 | 有人改了 `package.json` 依赖但未更新锁文件 | 执行 `pnpm install` 更新锁文件并一并提交，再重跑冻结安装验证 |

## 升级规则

- 小版本依赖升级：改 `package.json`/锁文件，跑 `pnpm typecheck`、`pnpm build`、`pnpm check:docs` 并人工预览；提交信息写清升级内容。
- Node/pnpm 或 Vite/TypeScript 大版本变化：先确认新版本要求，同步 `.nvmrc`、`packageManager`/`engines`、本文版本基线与 [architecture.md](architecture.md)；Toy CLI 升级后以 `toy --help` 校准发布文档。
