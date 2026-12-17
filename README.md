# AI Toys

面向 B站 Toy 平台的轻量互动小玩具集合。当前仓库是 **Vite + TypeScript + Toy JS SDK** 的工程骨架（starter 启动页），已内置 SDK 接入、能力探测、用户资料授权示例与安全区适配，并整理了开发规范、知识库与角色资产。

> **本文是项目的部署入口**：新电脑从这里开始，按最短路径把项目跑起来并部署到 Toy。需要了解规则看 [AGENTS.md](AGENTS.md)，需要查知识看 [docs/README.md](docs/README.md)。

## 环境要求

| 工具 | 要求 | 说明 |
| --- | --- | --- |
| Node.js | `>=22.12.0`（推荐 24 LTS，`.nvmrc` 为 `24.16.0`） | 运行 Vite 8 与类型检查 |
| pnpm | `11.28.5`（`package.json` 已锁定） | 用 `corepack enable` 或 `npm install -g pnpm@11.28.5` 安装 |
| Toy CLI | 仅发布需要（当前验证 v0.9.0） | B站 Toy 发布命令行工具 `toy` |
| Git | 任意较新版本 | 克隆仓库与提交 |

完整的新电脑配置、常见问题和升级规则见 [docs/environment.md](docs/environment.md)。

## 快速开始（本地运行）

```powershell
git clone https://github.com/ShiinaKuroko/AI_Toys.git
cd AI_Toys
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1 --port 5173 --strictPort
```

打开 `http://127.0.0.1:5173/`。普通浏览器可开发 UI；`getUserProfile` 等平台能力只在 B站 App / Toy 页面内完整可用，页面会通过 `toy.isSupport()` 自动探测并降级。

提交/发布前运行三道本地门禁：

```powershell
pnpm typecheck
pnpm build
pnpm check:docs
```

`pnpm preview` 可在本地预览 `dist/` 构建产物。

## 最短部署路径（发布到 Toy）

### 1. 第一次使用：安装并登录 Toy CLI（每台机器一次）

```powershell
# Windows PowerShell
irm https://boss.hdslb.com/toy-cli/toy/install.ps1 | iex
# 重新打开终端，使 PATH 生效；然后确认已登录
toy whoami
# 如果未登录（或登录态失效）：由你在浏览器完成 OAuth 授权
toy login
```

macOS / Linux 安装命令与更多说明见 [docs/reference/toy-cli.md](docs/reference/toy-cli.md)。登录态保存在本机用户目录 `~/.toy/session.json`，**不会也不应进仓库**。

### 2. 每次发布：构建生产制品

```powershell
pnpm install --frozen-lockfile
pnpm build
pnpm check:docs
Get-ChildItem dist -Recurse | Select-Object FullName,Length
```

只发布 `dist/`：它必须包含根级 `index.html`，资源使用 `./` 相对路径，不生成 `.map`，不包含 `src/`、`node_modules/`、`.scratch/` 或任何密钥。

### 3. 发布到 Toy

首次创建（会真实创建线上条目，先与项目所有者确认标题/slug/分类/可见性；参数以 `toy create --help` 为准）：

```powershell
toy create ./dist --title "<标题>" --slug <slug> --category TOOL --visibility link-only --yes
```

后续更新已有 Toy（把 `<toy-id>` 换成创建时输出的 ID）：

```powershell
toy update <toy-id> ./dist --yes
```

CI 中可使用绑定单个 Toy 的 Deploy Token：设置环境变量 `TOY_SESSION_TOKEN` 后执行 `toy update <toy-id> ./dist --yes --json`。Token 的创建、有效期与安全要求见 [docs/release.md](docs/release.md)。**当前尚未创建任何正式 Toy，仓库也没有配置 CI。**

发布前验收、版本记录与回滚步骤分别在 [docs/testing.md](docs/testing.md)、[docs/operations.md](docs/operations.md)、[docs/release.md](docs/release.md)。

## 仓库里有什么

| 位置 | 内容 |
| --- | --- |
| [src/](src/main.ts) | 前端源码：`main.ts` 入口、`modules/starter/` 业务模块、`sdk/` Toy SDK 适配层、`styles/global.css` 全局样式 |
| [index.html](index.html) | HTML 入口：`<head>` 同步加载平台 SDK，`#app` 内是 starter 静态骨架 |
| [assets/](assets/README.md) | 成品资产库，与代码分离；每个资产包全英文 kebab-case 命名并自带说明与清单 |
| [assets/ai-girl-catalog/](assets/ai-girl-catalog/README.md) | AI 娘图鉴：18 位 AI 拟人化角色、83 张图片、人物设定与结构化清单（约 50.40 MB，**当前未被打包进页面**） |
| [docs/](docs/README.md) | 唯一知识库：产品、设计、架构、开发、环境、资产、测试、发布、运维、安全、术语与参考文档 |
| [.agents/skills/](.agents/skills/dev-guide/SKILL.md) | 五个项目级 Skill：开发范式、Toy SDK、发布、资产维护、文档维护 |
| [AGENTS.md](AGENTS.md) | agent 工作护栏与 Skill 路由（防止项目跑偏，不重复部署手册） |
| [.scratch/](.scratch/.gitignore) | 临时文件区：只有 `.scratch/.gitignore` 入库，其余内容全部被 Git 忽略 |
| `dist/`、`node_modules/` | 构建产物与依赖，均被忽略，不提交 |

## 当前示例（starter）能做什么

- 加载平台 SDK 并显示“SDK 已加载 / 未加载”。
- 启动时对 `getUserProfile`、`getCloudStorage`、`getRankList`、`checkInputSafety`、`getContainerState` 逐个调用 `isSupport()` 展示支持情况。
- 用户点击按钮后调用 `getUserProfile()`，展示头像、昵称与 B站等级；首次调用由平台弹窗确认；`toyOpenId` 不展示、不记录。
- 在支持的容器内用 `getContainerState()` + `onContainerChange` 将安全区写入 CSS 变量，适配 B站 App 刘海与底部区域。
- 统一归一化 SDK 错误，对拒绝授权、未登录、不支持给出可读提示。

扩展能力时先读 [AGENTS.md](AGENTS.md) 与 [docs/development.md](docs/development.md)；业务代码只通过 [src/sdk/index.ts](src/sdk/index.ts) 使用平台能力，并遵守 [toy-sdk Skill](.agents/skills/toy-sdk/SKILL.md)。

## 资产与许可提示

AI 娘图鉴整理自 genderswapai.com 公开页面，原始作者、来源链接与许可声明保留在 [资产包 README](assets/ai-girl-catalog/README.md) 与 [manifest.json](assets/ai-girl-catalog/manifest.json)。其中仅部分角色档案/画廊卡片明确标注 CC BY-NC-SA 4.0，其余素材许可不明，**不构成商用或公开再分发授权**；使用前请核对，详见 [docs/assets.md](docs/assets.md)。

## 更多文档

- 知识库入口与全量索引：[docs/README.md](docs/README.md)
- 开发规范与新增模块：[docs/development.md](docs/development.md) · [docs/architecture.md](docs/architecture.md)
- 发布细节、Token 与回滚：[docs/release.md](docs/release.md) · 上线记录与排障：[docs/operations.md](docs/operations.md)
- 隐私、安全与凭据：[docs/security-privacy.md](docs/security-privacy.md)
