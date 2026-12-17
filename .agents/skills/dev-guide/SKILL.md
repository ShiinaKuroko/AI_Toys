---
name: dev-guide
description: 在本仓库开发代码、新增模块、重构或优化时使用：按目录边界、命名、类型安全与门禁清单落地改动。
---

# 开发范式（dev-guide）

## 何时使用

- 在 AI Toys 仓库写/改任何前端代码，新增功能模块或 Toy 入口，重构、修 bug、做性能优化、增删依赖时先加载本 Skill。
- 开始前同时读项目根 [AGENTS.md](../../../AGENTS.md) 与 [docs/development.md](../../../docs/development.md)；本文是执行清单，规则细节以该文档为准。

## 必读材料

- 目录与依赖边界：[docs/architecture.md](../../../docs/architecture.md)
- 交互、视觉与无障碍：[docs/design.md](../../../docs/design.md)
- 产品范围与现状：[docs/product.md](../../../docs/product.md)、[docs/roadmap.md](../../../docs/roadmap.md)
- 使用平台能力：加载同级 [toy-sdk Skill](../toy-sdk/SKILL.md)
- 测试与门禁：[docs/testing.md](../../../docs/testing.md)

## 执行步骤

1. **明确目标与边界**：用一两句话复述要解决的问题、验收标准、明确不做的内容。需求含糊或改动会扩大范围（新依赖、新框架、后端、对外发布）时，先向用户确认方案与取舍，再写代码。
2. **只读调查**：读相关源码、配置、文档与 `git status`；不覆盖他人/并发改动。临时脚本、截图、下载物一律放仓库根 `.scratch/`。
3. **选对位置**：
   - 启动入口：`src/main.ts` 只做全局样式导入与挂载选择；
   - 业务功能：`src/modules/<feature>/index.ts` + 私有 CSS，模块导出明确的 `mount<Feature>(root)`/API；
   - 平台能力：只经 `src/sdk/index.ts`；新 SDK 方法先扩类型/适配函数；
   - 公共 token/主题/reset：`src/styles/global.css`；资产：`assets/<bundle>/`；
   - 不把业务逻辑塞进 `index.html`、`main.ts` 或 SDK 层。
4. **命名与格式**：目录/文件/类名小写英文 kebab-case；TS 变量函数 camelCase、类型 PascalCase、常量 UPPER_SNAKE_CASE；遵循 `.editorconfig`（UTF-8、LF、2 空格）。
5. **实现**：
   - 保持 TypeScript 严格模式：优先具体类型与类型守卫，不用 `any`/`@ts-ignore` 绕过；错误按 SDK 规范归一化。
   - 异步操作有加载/禁用/成功/失败/重试；权限调用必须由用户手势触发并优雅降级；
   - 用户/SDK 文本用 `textContent` 或安全 DOM API，不拼 `innerHTML`；
   - 复用全局 CSS 变量并补深色/窄屏/减少动效；新图片按需引用，不导入整个资产库；
   - 新依赖先论证必要性，安装后提交锁文件并同步环境/架构文档。
6. **验证**：运行

```powershell
pnpm typecheck
pnpm build
pnpm check:docs
```

   涉及界面时启动 `pnpm dev` 或 `pnpm preview` 实际预览核心流程；真实 App 才能验证的能力如实标为未验证。
7. **收尾**：加载 [docs-maintenance Skill](../docs-maintenance/SKILL.md) 更新归属文档与索引；按 `<type>: <中文简述>` 准备提交说明（本仓库不加 GT 单号），核对暂存内容不夹带临时文件、构建产物或无关改动。

## 禁止事项

- 不在业务模块直接访问 `window.toy`。
- 不把临时文件写到 `.scratch/` 之外，不提交 `.scratch/` 内容。
- 不跳过验证声称完成；不把未在真实容器验证的能力写成已验证。
- 不为简单需求引入框架/大型依赖；不手改锁文件。
- 不做未经确认的对外写入（创建/更新 Toy、Token、push 等）。
