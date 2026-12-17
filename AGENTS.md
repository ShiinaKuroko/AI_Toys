# AGENTS.md · AI Toys 项目护栏

> **定位**：保证项目在任何 agent/协作者手里都能**正常、不脱轨地持续运行**。本文只写红线、职责边界与 Skill 路由。
> **不是部署手册**：最短部署步骤看根目录 [README.md](README.md)；知识、事实与细节看 [docs/README.md](docs/README.md)。
> 适用范围：进入本仓库工作的所有 agent 与协作者。最后更新：2026-12-17。

## 1. 开工前必须做

1. 读根目录 [README.md](README.md) 了解项目与部署入口；读 [docs/README.md](docs/README.md) 按目标选择归属文档，再读与任务相关的归属文档。
2. 先只读调查、拿事实：目标、范围、验收标准、影响文件与风险讲清楚；**未经用户明确确认，不扩大范围、不做对外写入**。
3. 不熟悉的平台能力先查 [docs/reference/toy-sdk-abilities.md](docs/reference/toy-sdk-abilities.md) 与 [Toy CLI 参考](docs/reference/toy-cli.md)；命令参数以本机 `toy --help` 为准，不凭记忆编造。
4. 用户说法与代码/文档/实测冲突时，先明确给出证据与影响，再按用户决定执行；不沉默顺从，也不擅自改掉用户要求。

## 2. 不可违反的红线

### 文件与临时区

- 所有临时文件、脚本、截图、下载物、日志只放 `.scratch/`；不写到系统临时目录、用户主目录、桌面或仓库外。
- `.scratch/` 只追踪它自己的 `.gitignore`；**绝不提交 `.scratch/` 里的任何内容**。
- 成品资产只放 `assets/<bundle>/` 并与代码分离；资产目录和文件名一律小写英文 kebab-case（标准名 `README.md`、`manifest.json` 例外）；不改、不删来源/作者/许可信息。
- 资产许可不明确不等于可用：不宣称已获授权，不替用户“处理掉”许可不明素材；正式使用前提示核对。
- `node_modules/`、`dist/`、`.env*`、日志、缓存、`.map`、密钥与登录令牌永远不进 Git。

### 代码与平台能力

- 业务模块只能从 `src/sdk/index.ts` 使用平台能力，**不直接访问 `window.toy`**；新能力先在 SDK 适配层补类型/辅助函数。
- `getUserProfile` 等需授权的调用只能由用户手势触发；不自动弹窗、不循环请求、不绕过拒绝。
- 对仅 App 可用的能力先 `isSupport` 或捕获不支持错误并优雅降级；普通浏览器不能白屏/抛未处理异常。
- 隐私最小化：`toyOpenId` 不展示、不记录、不上报、不持久化；不打印/提交任何令牌、session、用户敏感数据。
- 来自 SDK/用户/资产的内容只用 `textContent` 或安全 DOM API 渲染，禁止拼接 `innerHTML`、`eval` 或引入来源不明脚本。
- 构建规范：`base: './'`、`sourcemap: false`；不改回绝对路径或开启 sourcemap；上传平台只传 `dist/`。
- 不无理由引入框架/状态库/后端服务；新增依赖必须说明必要性并提交锁文件。

### 文档与知识库

- 职责不冲突：`README.md` = 项目门面 + **部署入口**；`AGENTS.md` = **护栏/Skill 路由**；`docs/` = 单一事实来源；`.agents/skills/` = 可执行流程；代码与配置 = 最终事实。
- 同一规则只在其归属文档展开，其他地方只链接不复述；新增知识默认平铺 `docs/<topic>.md` 并登记 [docs/README.md](docs/README.md)，不擅自增加多级目录。
- 任何实质改动（代码、配置、资产、流程、发布、环境）在收尾前必须按 [docs-maintenance Skill](.agents/skills/docs-maintenance/SKILL.md) 同步文档并运行 `pnpm check:docs`。
- 文档只写可验证的事实；未确定写“待定/开放问题”，不编造功能、数据、验证结果或平台行为；未运行的检查不得声称通过。
- 重大且难回退的决策写 ADR 到 `docs/decisions/`；不改写历史 ADR，用新 ADR 标记取代。

### 对外操作与 Git

- 创建/更新/回滚线上 Toy、创建/吊销/轮换 Token、push、删除远端或覆盖用户改动，必须先得到用户明确确认（用户在本轮已明确授权且范围锁定的操作可连续完成）。
- 提交前核对 `git status` 与 `git diff --staged`；只提交本次相关文件，不夹带无关改动或分叉的并发目录。
- 本仓库提交信息格式：`<type>: <中文简述>`（如 `feat: 新增图鉴模块`、`fix: 修复授权失败提示`、`docs: 更新发布说明`），**不加 GT 单号前缀**，除非用户当场另有要求。
- 不 force push 主分支，不删除远端历史；回滚按 [docs/release.md](docs/release.md) 用干净提交重建发布。

## 3. Skill 路由（对应任务先加载）

| 任务 | 加载 Skill | 归属事实文档 |
| --- | --- | --- |
| 开发、加模块、重构、优化代码、代码自检 | [dev-guide](.agents/skills/dev-guide/SKILL.md) | [development.md](docs/development.md) · [architecture.md](docs/architecture.md) · [design.md](docs/design.md) |
| 接入/扩展/排查 Toy SDK 能力 | [toy-sdk](.agents/skills/toy-sdk/SKILL.md) | [SDK 能力清单](docs/reference/toy-sdk-abilities.md) · [security-privacy.md](docs/security-privacy.md) |
| 构建发布、更新、回滚、CI Token | [toy-deploy](.agents/skills/toy-deploy/SKILL.md) | 根 [README.md](README.md)（部署入口）· [release.md](docs/release.md) · [testing.md](docs/testing.md) · [operations.md](docs/operations.md) |
| 新增/改名/替换/删除资产 | [asset-management](.agents/skills/asset-management/SKILL.md) | [assets.md](docs/assets.md) · [assets/README.md](assets/README.md) |
| **任何任务收尾**、新增/修改/归档文档 | [docs-maintenance](.agents/skills/docs-maintenance/SKILL.md) | [docs/README.md](docs/README.md) |

多个 Skill 同时适用时按任务阶段加载；**`docs-maintenance` 是每次任务完成前的强制收尾步骤**，不是可选项。

## 4. 完成定义（Definition of Done）

1. 实现与需求范围一致，没有越界写入或未经确认的对外操作。
2. `pnpm typecheck`、`pnpm build`、`pnpm check:docs` 全部通过；涉及界面的改动已本地预览，无法验证的真实 App/平台行为明确列为未验证。
3. 没有新增密钥、隐私泄露、直接 `window.toy` 访问、临时文件入库、整包资产误入产物或无关改动。
4. 已按 `docs-maintenance` 更新归属文档与索引，文档中不残留与新事实冲突的陈述。
5. 向用户汇报：做了什么、改了哪些文件、验证结果、已知风险/未验证项、需要用户决定或授权的事项。
