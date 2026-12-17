# AI Toys 知识库

> 这里是项目的唯一知识入口：产品、设计、架构、开发、环境、资产、测试、发布、运维、安全与参考都在这一层平铺，最多只到 `decisions/` 和 `reference/` 两个归档子目录。
> 最后核对：2026-12-17 ｜ 维护流程见 `.agents/skills/docs-maintenance/SKILL.md`

## 按目标阅读

| 我想…… | 建议阅读顺序 |
| --- | --- |
| 刚拿到仓库 / 换新电脑 | [项目 README](../README.md) → [环境配置](environment.md) → [技术架构](architecture.md) → [开发范式](development.md) |
| 想清楚做什么产品 | [产品说明](product.md) → [路线图](roadmap.md) → [设计原则](design.md) → [安全隐私](security-privacy.md) |
| 规划《潮汐物语》（工作名）玩法 | [玩法设计蓝图（草案）](game-tidal-tales.md) |
| 写代码 / 加模块 / 重构 | [开发范式](development.md) → [技术架构](architecture.md) → [Toy SDK 约束](../.agents/skills/toy-sdk/SKILL.md) → [测试](testing.md) |
| 使用或补充素材资产 | [资产体系](assets.md) → [资产区规则](../assets/README.md) → [AI 娘图鉴](../assets/ai-girl-catalog/README.md) |
| 发布 / 线上出问题 | [项目 README](../README.md)（部署入口） → [测试](testing.md) → [发布与回滚](release.md) → [运维](operations.md) |
| 查阅原始资料 / 术语 | [术语表](glossary.md) → [SDK 能力清单](reference/toy-sdk-abilities.md) → [Toy CLI 参考](reference/toy-cli.md) |
| 了解某个约定为什么这样定 | [ADR 0001：仓库布局](decisions/0001-repository-layout.md) |

## 文档地图（全量索引）

| 文档 | 管辖内容 | 什么时候必须更新 |
| --- | --- | --- |
| [README.md](README.md) | 知识库入口、阅读路径、本索引 | 新增、改名、归档任何文档时 |
| [product.md](product.md) | 产品定位、用户、价值、边界、非目标、开放问题 | 产品方向或范围变化时 |
| [roadmap.md](roadmap.md) | 阶段、里程碑、候选方向、开放问题 | 里程碑状态或优先级变化时 |
| [design.md](design.md) | 设计原则、视觉基线、交互模式、文案、无障碍 | 交互/视觉规范或组件模式变化时 |
| [game-tidal-tales.md](game-tidal-tales.md) | 《潮汐物语》（工作名，候选名见文档 §0.2）AI 娘放置经营 + 2.5D 网格小镇玩法设计蓝图（数值、建筑、科技、道路、组合、素材任务书） | 玩法设定确认或变更时 |
| [architecture.md](architecture.md) | 技术栈、数据流、目录边界、SDK 适配、构建、扩展点 | 模块边界、依赖、构建或数据流变化时 |
| [development.md](development.md) | 开发范式、命名、新增模块、重构优化、依赖治理、自检 | 工程约定或脚手架流程变化时 |
| [environment.md](environment.md) | 工具链版本、新电脑配置、登录、常见问题、升级规则 | 版本基线或环境步骤变化时 |
| [assets.md](assets.md) | 资产原则、资产包摘要、命名与引用、许可、运行时用法 | 资产包增删、结构或使用方式变化时 |
| [testing.md](testing.md) | 测试层次、手工清单、兼容性、发布前门禁、已知限制 | 测试策略、验收项或已验证范围变化时 |
| [release.md](release.md) | 构建制品、创建/更新 Toy、CI Token、版本记录、回滚 | 发布流程、平台规则或回滚方式变化时 |
| [operations.md](operations.md) | 发布后核查、版本记录、巡检、故障排查 | 线上状态、发布记录或故障处理变化时 |
| [security-privacy.md](security-privacy.md) | 凭据、用户数据最小化、前端安全、依赖安全、内容合规 | 数据流、权限、依赖或安全策略变化时 |
| [glossary.md](glossary.md) | 项目与平台术语 | 引入新术语或缩略语时 |
| [decisions/](decisions/) | 架构与协作决策记录（ADR，只能追加或标记废弃） | 做出难回退的重要决定时 |
| [reference/toy-sdk-abilities.md](reference/toy-sdk-abilities.md) | 平台原始 SDK 能力清单（上游资料快照） | 平台发布新版文档时整篇替换并在文首注明来源日期 |
| [reference/toy-cli.md](reference/toy-cli.md) | 平台原始 CLI 上手步骤（上游资料快照） | 同上；本项目自己的用法写在项目 README 与 release.md |

## 维护约束

- **单一事实来源**：同一规则只在其归属文档展开，其他文档只链接、不复述。`README.md` 是部署入口，`AGENTS.md` 是防止项目脱轨的护栏，本文是知识库索引。
- **平铺优先**：新主题默认直接新增 `docs/<topic>.md` 并登记到上表；不要再建多级领域目录。确需归档原始资料时才用 `reference/`。
- **先改事实再改文档**：实现和文档不一致时，以可验证的事实为准并立即同步；未确定的内容明确写“待定/开放问题”，不编造。
- **每次实质改动**：运行 `pnpm check:docs`（校验索引覆盖与相对链接），并在任务收尾按 `.agents/skills/docs-maintenance/SKILL.md` 汇报。
