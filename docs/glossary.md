# 术语表

> 角色：项目与平台常用词 ｜ 最后核对：2026-12-17

| 术语 | 含义 | 参考 |
| --- | --- | --- |
| Toy | B站 Toy 平台上的一个前端小作品/互动页面，本仓库的发布对象 | [product.md](product.md) |
| Toy SDK | 平台提供的浏览器 SDK 脚本，加载后在页面中暴露 `window.toy` | [reference/toy-sdk-abilities.md](reference/toy-sdk-abilities.md) |
| `window.toy` | SDK 全局对象；业务代码统一通过 [src/sdk/index.ts](../src/sdk/index.ts) 访问 | [architecture.md](architecture.md) |
| `isSupport(ability)` | 探测当前环境是否支持某个能力，返回 `Promise<boolean>` | 同上 |
| `getUserProfile()` | 经用户手势与平台确认后读取头像、昵称、等级与当前 Toy 内假名标识 | [security-privacy.md](security-privacy.md) |
| `toyOpenId` | 当前 Toy 内稳定的用户假名标识，不跨 Toy；本项目不展示、不记录、不持久化 | [security-privacy.md](security-privacy.md) |
| 安全区（safeArea） | 容器需要避让的顶部/底部/左右区域，单位 CSS px，写入 `--safe-*` CSS 变量 | [design.md](design.md) |
| 容器状态（container state） | `getContainerState()` 返回的设备类型、安全区、方向、沉浸式等信息及变化事件 | [architecture.md](architecture.md) |
| 用户手势（user gesture） | 由用户真实点击/触摸触发的调用时机；资料授权等敏感能力必须先有手势 | [design.md](design.md) |
| Toy CLI | 发布命令行工具 `toy`，负责登录、创建、更新、预览、Token 管理 | [reference/toy-cli.md](reference/toy-cli.md)、[release.md](release.md) |
| Deploy Token | 绑定单个已存在 Toy 的 CI 发布令牌（`TOY_SESSION_TOKEN`），默认 30 天、最长 90 天 | [release.md](release.md) |
| starter | 当前仓库的启动页示例模块 `src/modules/starter/`，也用于验证 SDK 与环境 | [README.md](../README.md) |
| `.scratch/` | 唯一临时工作区：只有 `.scratch/.gitignore` 入库，其余内容全部被 Git 忽略 | [development.md](development.md) |
| 资产包（asset bundle） | `assets/<bundle>/` 下经过整理、自带说明与清单的成品素材，与代码分离 | [assets.md](assets.md) |
| catalog | 资产包中面向表格查看的清单，如 `assets/ai-girl-catalog/catalog.csv` | [AI 娘图鉴](../assets/ai-girl-catalog/README.md) |
| Skill | 放在 `.agents/skills/<name>/SKILL.md` 的项目级操作指南，由 agent 按任务加载 | [AGENTS.md](../AGENTS.md) |
| ADR | Architecture Decision Record，记录重要且难回退的决策及理由；本项目放 `docs/decisions/` | [ADR 0001](decisions/0001-repository-layout.md) |
| 门禁（gate） | 完成任务前必须通过的检查，如 `pnpm typecheck`、`pnpm build`、`pnpm check:docs` | [development.md](development.md)、[testing.md](testing.md) |
