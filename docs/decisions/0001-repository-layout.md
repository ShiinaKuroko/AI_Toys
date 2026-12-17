# ADR 0001：仓库布局与协作规范

- 状态：已接受（2026-12-17）
- 决策人：项目所有者
- 相关：[README.md](../README.md) · [architecture.md](../architecture.md) · [assets.md](../assets.md)

## 背景

仓库最初只有 Vite + TypeScript + Toy SDK 骨架，同时放入了从 genderswapai.com 整理的中文命名资产目录 `AI娘图鉴/` 与一次性调研目录 `genderswapai_probe/`。需要建立一套能随项目长期演进、可让新电脑/新 agent 快速接手的仓库约定：临时文件有固定去处、资产与代码分离且路径统一英文、文档知识库覆盖完整又不堆层级、agent 行为有护栏且不重复部署文档。

## 决策

1. **临时文件统一放 `.scratch/`**：`.scratch/.gitignore` 写入 `*` 与 `!.gitignore` 并入库，其余内容全部被 Git 忽略；不在系统临时目录或仓库外写临时文件。
2. **资产与代码分离、目录与文件名全英文**：成品资产放 `assets/<bundle>/`；`AI娘图鉴/` 迁移为 `assets/ai-girl-catalog/`，内部目录/文件改为小写 kebab-case，manifest、CSV、Markdown 链接同步更新并通过哈希与链接校验。一次性探针 `genderswapai_probe/` 已删除且不入库。
3. **README 与 AGENTS 职责分离**：根 [README.md](../README.md) 是项目门面与**部署入口**（最短可执行步骤）；根 [AGENTS.md](../../AGENTS.md) 是**护栏**，只规定 agent 必须遵守的边界、skill 路由与收尾检查，不重复部署细节。
4. **知识库平铺、覆盖完整**：`docs/` 根目录直接放各领域文档（产品、路线图、设计、架构、开发、环境、资产、测试、发布、运维、安全隐私、术语），由 [docs/README.md](../README.md) 做唯一索引与阅读路径；仅保留 `docs/decisions/`（ADR）与 `docs/reference/`（原始参考文档快照）两个一层归档目录。
5. **用项目 Skill 固化流程**：`.agents/skills/` 下五个 Skill——`dev-guide`（开发范式）、`toy-sdk`（SDK 约束）、`toy-deploy`（发布，指向 README 入口）、`asset-management`（资产维护）、`docs-maintenance`（知识库生成与收尾维护）。AGENTS.md 负责路由，Skill 负责可执行步骤，文档负责事实。
6. **src 轻量归位**：`main.ts` 只做入口；启动页逻辑进 `src/modules/starter/`，SDK 类型/辅助进 `src/sdk/index.ts`，全局样式进 `src/styles/global.css`，starter 私有样式留在模块内。暂不引入框架或额外抽象，保持行为不变。
7. **Git 与部署**：提交到 `https://github.com/ShiinaKuroko/AI_Toys.git` 的 `main` 分支；本仓库提交信息不加 `GT-XXXX` 单号（按项目所有者 2026-12-17 指示），格式为 `<type>: <中文简述>`。资产许可以原文声明保留，所有者决定不在仓库内逐项处理许可不明素材。

## 后果

- 正面：临时文件不再污染仓库；代码与素材边界清晰；新人可按 README 配环境、按 docs 索引定位知识、按 skills 执行流程；机器清单与链接可校验，减少重命名后引用失效。
- 成本与约束：资产重命名必须同步 README/manifest/CSV/角色设定及 Skill 说明；新增知识主题要登记到 docs 索引；维护文档时要避免同一规则多处复述导致漂移。
- 遗留风险：AI 娘图鉴部分素材许可不明确，已如实记录，不代表获授权；`docs/reference/` 为平台文档快照，需要随上游更新。

## 考虑过的备选

- **多级目录知识库（按领域再分层）**：被否决——层级过深、检索成本高且覆盖不足；改为平铺加一张全量索引表。
- **保留探针与原始 HTML 入库**：被否决——属一次性调研过程，不是可复用成品；删除前已完成资产迁移校验。
- **保留中文资产目录名、只改显示层**：被否决——跨平台路径与工具兼容风险高，统一英文 kebab-case，中文保留在内容与原始标题字段。
- **让 AGENTS.md 包含部署手册**：被否决——会与 README 职责重叠且容易漂移；AGENTS 只做路由与红线。
