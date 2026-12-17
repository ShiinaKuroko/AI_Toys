# 路线图与待办

> 角色：阶段、进展与候选方向 ｜ 最后核对：2026-12-17 ｜ 状态：活文档（完成一项就更新）

## 阶段总览

| 阶段 | 目标 | 状态 | 进入/完成标准 |
| --- | --- | --- | --- |
| M0 仓库地基 | 工程骨架可构建、规范与知识库落地、资产入库 | 已完成（2026-12-17） | 类型检查、构建、文档校验通过；首次提交推送 `main` |
| M1 首个可玩原型 | 选定一个主题，做出可完整走通的核心玩法 | 未开始 | 有明确玩法说明；核心流程在本地可玩；真实 B站 App/Toy 内完成一次能力验证 |
| M2 首次发布 | 以 `dist/` 创建 Toy 并通过预览与验收 | 未开始 | `toy create` 成功；预览链接在 App/Web 可用；验收清单通过；线上记录写入 [operations.md](operations.md) |
| M3 迭代运营 | 根据反馈与数据迭代内容/体验 | 未开始 | 建立反馈渠道与版本节奏；每次发布有记录与回滚路径 |

## M0 已完成项（事实清单）

- Vite 8 + TypeScript 严格模式 + Toy JS SDK 启动页，源码按 `src/modules/`、`src/sdk/`、`src/styles/` 归位。
- 工程环境基线：`.nvmrc`、`packageManager`、`.editorconfig`、`.gitattributes`、锁文件与文档校验脚本。
- 资产与代码分离：`assets/ai-girl-catalog/` 全英文目录与文件名，清单、CSV、Markdown 引用同步；资产区规则见 [assets/README.md](../assets/README.md)。
- 文档知识库平铺化与五个项目 skill；`README.md` 作为部署入口，`AGENTS.md` 作为护栏。

## M1 候选方向池（待评估，不是承诺）

| 候选 | 可能用到的能力/资产 | 需要先验证的问题 |
| --- | --- | --- |
| 角色图鉴/拟人化小互动 | AI 娘图鉴立绘与设定、`getUserProfile` 可选 | 玩法是否足够轻且有记忆点？素材使用范围与许可？ |
| AI 工具主题小测试 / 趣味生成器 | 纯前端逻辑、`checkInputSafety`（如涉及用户输入） | 不接后端能否保持内容有趣且可维护？ |
| 轻量排行/收集类 | `getCloudStorage` / `submitScore` / `getRankList` | 审核要求、数据最小化与滥用处理成本？ |
| 分享/保存型小玩具 | `share` / `saveImageToAlbum` 等 App 能力 | 非 App 环境如何降级？图片生成与渲染成本？ |

## 开放问题与阻塞

- 首个正式 Toy 的主题、玩法与目标用户场景尚未拍板（见 [product.md](product.md)）。
- 真实 B站 App 内的授权弹窗、安全区与性能尚未实测；M1 必须补上真机验证。
- 资产许可情况已如实记录，商用/公开扩散前需逐项确认（见 [assets.md](assets.md)）。

## 维护规则

- 阶段状态、里程碑验收项变化时更新本文；具体任务流水不要写进这里，用提交记录或任务工具管理。
- 方向从候选池进入实施时，先补 [product.md](product.md) 的范围与 [design.md](design.md) 的交互，再改代码。
