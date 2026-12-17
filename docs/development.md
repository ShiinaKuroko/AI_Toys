# 开发范式

> 角色：怎么在本仓库写代码、加模块、做重构与自检 ｜ 最后核对：2026-12-17

## 开工顺序

1. 读根目录 [AGENTS.md](../AGENTS.md) 与 [docs/README.md](README.md)，明确本次目标、范围与验收标准。
2. 读与任务相关的归属文档：产品/范围见 [product.md](product.md)，交互见 [design.md](design.md)，模块边界见 [architecture.md](architecture.md)，SDK 调用见 [toy-sdk](../.agents/skills/toy-sdk/SKILL.md) Skill。
3. 先读现有代码与配置再动手；不确定的需求、会扩大范围或涉及外部发布的操作，先向项目所有者确认。
4. 开工前把临时脚本、下载物、分析产物一律写到 `.scratch/`。

## 目录职责速查

| 路径 | 放什么 | 不放什么 |
| --- | --- | --- |
| `index.html` | HTML 入口、Toy SDK 外链、当前页面静态骨架 | 业务逻辑、内联大段脚本/样式 |
| `src/main.ts` | 全局样式导入、挂载入口模块 | 页面逻辑、SDK 调用细节 |
| `src/modules/<feature>/` | 一个业务功能的 `index.ts`、私有 CSS、局部模板/组件 | 跨模块通用工具、全局样式变量 |
| `src/sdk/` | Toy SDK 类型声明、错误归一化、通用适配函数 | 业务 UI、页面文案表、具体玩法逻辑 |
| `src/styles/global.css` | 设计 token、主题变量、reset、基础布局 | 某一模块专属的组件样式 |
| `assets/<bundle>/` | 整理后的成品资产及自描述清单 | 下载脚本、原始探测产物、运行时代码 |
| `docs/` | 归属明确的项目知识文档 | 临时任务流水、未证实猜测 |
| `.agents/skills/` | 项目级操作规范 Skill | 业务源码、资产文件 |
| `scripts/` | 可重复运行的仓库校验/工具脚本 | 一次性抓取脚本（放 `.scratch/`） |
| `.scratch/` | 任意临时文件、调研脚本、截图 | 被代码 import 的正式文件 |
| `dist/`、`node_modules/` | 构建产物与依赖（均忽略） | 任何手工维护的源码/文档 |

## 命名规范

- 目录、源码文件名、资产目录/文件名、文档文件名：小写英文 kebab-case（如 `check-docs.mjs`、`toy-sdk.md`、`three-view-variants`）；仅通用标准文件名 `README.md`、`MANIFEST`/`manifest.json` 例外。
- TypeScript：变量/函数 camelCase，类型/接口 PascalCase，常量 UPPER_SNAKE_CASE；模块入口统一 `index.ts` 并具名导出挂载函数或明确 API。
- CSS：类名小写 kebab-case；模块私有样式放模块目录；设计变量在 `global.css` 的 `:root` 定义并补深色主题。
- 不要新建中文或带空格的文件/目录名；中文只出现在内容、界面文案和素材原始标题中（素材索引里的标题字段可保留原文）。

## 如何新增一个模块 / 新 Toy 入口

1. **先定边界**：在 [product.md](product.md) / [roadmap.md](roadmap.md) 确认玩法属于当前范围；把模块职责、输入输出、依赖的 SDK 能力写进 [architecture.md](architecture.md)（小幅试用可先写到任务说明，合并时补）。
2. **建目录**：在 `src/modules/<feature>/` 新建 `index.ts`，样式放同目录 `<feature>.css`；需要拆分内部组件时在模块目录下建子文件，不跨模块深层引用。
3. **写挂载函数**：模块从 `src/sdk/index.ts` 取能力，自行管理自己的 DOM 子树、事件、状态；不要污染其他模块的选择器。最小骨架：

```ts
// src/modules/demo/index.ts
import { getToy, normalizeToyError } from '../../sdk'
import './demo.css'

export function mountDemo(root: HTMLElement): void {
  const section = document.createElement('section')
  section.className = 'demo'
  root.append(section)
  // 1. 渲染占位与可访问结构；2. 探测 isSupport；3. 绑定用户手势；4. 处理成功/失败/降级
  void getToy()
  void normalizeToyError
}
```

4. **DOM 与样式**：小范围启动页沿用 [index.html](../index.html) 的静态骨架与 id；独立新 Toy 优先由模块自己创建带前缀类名的 DOM 子树，避免改动其他模块的模板。样式使用全局 token，增加移动端窄屏与深色模式适配。
5. **接入入口**：在 `src/main.ts` 导入并挂载当前入口模块；若同时存在多个 Toy 页面，先引入 hash 路由并写清“路由 → 模块”映射，别把所有逻辑堆在 `main.ts`。
6. **接 SDK**：先查 `docs/reference/toy-sdk-abilities.md` 的调用约束；需要新方法时先扩展 `src/sdk/index.ts` 类型/适配函数，再在模块里使用；不要在各模块里写 `window.toy`。
7. **状态完整**：加载、空态、失败、权限拒绝、能力不支持、移动端安全区都要有处理；不要只做成功路径。
8. **验证与文档**：按下方自检清单验证；收尾加载 `docs-maintenance` Skill 同步归属文档与索引。

## 代码优化与重构

- **触发优化**：重复逻辑第三次出现、函数同时承担多个变化原因、模块边界开始互相依赖、构建产物或首屏明显过重、类型逃逸/裸 `any`/DOM 断言变多、出现真实性能问题。不要为“看起来高级”提前抽象。
- **优先顺序**：先保证行为测试/手工验证有依据，再小步重命名、提取函数、消除重复、收紧类型、按需拆文件；每一步保持可运行。
- **类型与错误**：保持 strict 通过；优先用具体联合类型和类型守卫，不用 `any` 或 `@ts-ignore` 掩盖问题；SDK 错误统一经 `normalizeToyError`。
- **性能**：只打包用到的图片/字体；大图压缩并懒加载/按需 import；不在首屏加载整包资产；利用 Vite 的 4KB 内联阈值减少小散文件，但不要把大文件 Base64 内联进 JS；避免无意义的全局重渲染。
- **可维护性**：常量命名清楚、模块入口只导出需要对外的东西、注释解释“为什么”而非重复代码；用户可见文案保持中文，与设计规范一致。
- **重构收尾**：跑 `pnpm typecheck`、`pnpm build`，本地预览核心交互；检查 `git diff` 不夹带无关改动；更新架构/开发文档中受影响的条目。

## 依赖治理

- 默认不加依赖，先问标准库/浏览器 API/现有代码能否解决。
- 需要新增开发依赖时用 `pnpm add -D <pkg>`，提交 `package.json` 与 `pnpm-lock.yaml`；安装后跑完整构建与类型检查。
- 不手改锁文件；不提交 `node_modules/`。
- Node、pnpm、Vite、TypeScript 等基线版本变更时同步 `.nvmrc`、`package.json`、[environment.md](environment.md) 与 [architecture.md](architecture.md)。

## 提交与临时文件纪律

- 临时文件只进 `.scratch/`；不要为了省事写到项目根、桌面或系统临时目录。
- 提交前核对 `git status` 与 `git diff --staged`；只暂存本次相关文件，绝不提交 `.scratch/` 内容、`dist/`、`node_modules/`、日志、环境变量或任何登录令牌。
- 本仓库提交信息格式为 `<type>: <中文简述>`（如 `feat: 增加图鉴浏览模块`、`docs: 补充发布回滚步骤`），**不加 GT 单号前缀**（除非用户当场另有要求）；一次提交只做一件事。
- 推送到 `origin main` 前确认远端为项目所有者指定仓库；不要 force push。

## 完成前的自检清单

- [ ] 需求/范围写清，没有未经确认的对外操作（创建/更新 Toy、创建 Token、push 等）。
- [ ] `pnpm typecheck` 通过。
- [ ] `pnpm build` 通过；`dist/` 只含静态产物，无 `.map`。
- [ ] 已本地预览或说明为何无法预览；手动走查核心流程（成功、拒绝/失败、不支持、窄屏/深色如涉及）。
- [ ] 没有直接访问 `window.toy` 的业务代码；新 SDK 能力有类型与降级处理。
- [ ] 没有把临时文件、密钥、整包资产或无关文件带入提交。
- [ ] 已按 `docs-maintenance` 更新归属文档，并通过 `pnpm check:docs`。
